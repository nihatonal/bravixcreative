
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cache } from "react";
import { setRequestLocale } from "next-intl/server";

import BlogPost from "@/components/blog/BlogPost";
import type { Post } from "@/types/post";
import { urlFor } from "@/sanity/lib/image";

import {
  blogSlugMapping,
  blogSlugToGroupMap,
} from "@/utils/generated/blogSlugMapping.generated";

import type { Locale } from "@/utils/generated/blogSlugMapping.generated";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://bravixcreative.com"
).replace(/\/+$/, "");

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "https://bravix-server.vercel.app"
).replace(/\/+$/, "");

type PageProps = {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
};

type ApiResponse<T> = {
  ok: boolean;
  data: T;
  error?: string;
};

class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchFromApi<T>(path: string): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new ApiError(
      `API request failed: ${path}`,
      res.status
    );
  }

  const json: ApiResponse<T> = await res.json();

  if (!json.ok) {
    throw new ApiError(
      json.error || `API response not ok: ${path}`,
      res.status
    );
  }

  return json.data;
}

const getPost = cache(
  async (slug: string, locale: Locale) => {
    try {
      return await fetchFromApi<Post | null>(
        `/api/post/${encodeURIComponent(slug)}?lang=${encodeURIComponent(locale)}`
      );
    } catch (error) {
      if (
        error instanceof ApiError &&
        error.status === 404
      ) {
        return null;
      }

      throw error;
    }
  }
);

const getPopularBlogs = cache(
  async (locale: Locale) => {
    try {
      return await fetchFromApi<Post[]>(
        `/api/popular-blogs?lang=${encodeURIComponent(locale)}`
      );
    } catch (error) {
      console.error("Popular blogs request failed:", error);

      return [];
    }
  }
);

export async function generateStaticParams() {
  const params: Array<{
    locale: Locale;
    slug: string;
  }> = [];

  for (const translations of Object.values(blogSlugMapping)) {
    for (const [locale, slug] of Object.entries(translations)) {
      if (
        slug &&
        (locale === "tr" ||
          locale === "en" ||
          locale === "ru")
      ) {
        params.push({
          locale: locale as Locale,
          slug,
        });
      }
    }
  }

  return params;
}

const localeConfig = {
  tr: {
    ogLocale: "tr_TR",
    notFound: "Makale bulunamadı",
    description:
      "Bravix Creative ile web geliştirme, e-ticaret, özel yazılım ve dijital tasarım dünyasındaki güncel gelişmeleri keşfedin.",
  },
  en: {
    ogLocale: "en_US",
    notFound: "Article not found",
    description:
      "Explore the latest insights from Bravix Creative on web development, e-commerce, custom software and digital design.",
  },
  ru: {
    ogLocale: "ru_RU",
    notFound: "Статья не найдена",
    description:
      "Актуальные материалы Bravix Creative о веб-разработке, электронной коммерции, программных решениях и цифровом дизайне.",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;

  const config =
    localeConfig[locale] || localeConfig.en;

  const post = await getPost(slug, locale);

  if (!post) {
    return {
      title: config.notFound,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical =
    `${SITE_URL}/${locale}/blog/${post.slug}`;

  const group = blogSlugToGroupMap[slug];

  const translations =
    blogSlugMapping[group] || {};

  const languages: Record<string, string> = {};

  for (const [lang, translatedSlug] of Object.entries(
    translations
  )) {
    if (!translatedSlug) continue;

    languages[lang] =
      `${SITE_URL}/${lang}/blog/${translatedSlug}`;
  }

  languages[locale] = canonical;

  if (languages.en) {
    languages["x-default"] = languages.en;
  }

  const description =
    post.excerpt || config.description;

  const title = post.title;

  const socialImage = post.image
    ? urlFor(post.image)
        .width(1200)
        .height(630)
        .fit("crop")
        .url()
    : `${SITE_URL}/og/blog.jpg`;

  const alternateLocales = Object.keys(languages)
    .filter(
      (lang): lang is Locale =>
        lang !== locale &&
        (lang === "tr" ||
          lang === "en" ||
          lang === "ru")
    )
    .map((lang) => localeConfig[lang].ogLocale);

  return {
    title,
    description,

    authors: [
      {
        name: post.author?.name || "Bravix Creative",
      },
    ],

    alternates: {
      canonical,
      languages,
    },

    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Bravix Creative",
      type: "article",
      locale: config.ogLocale,
      alternateLocale: alternateLocales,
      publishedTime: post.publishedAt,
      authors: [
        post.author?.name || "Bravix Creative",
      ],
      section: post.category?.title,
      tags: (post.tags ?? [])
        .map((tag) => tag.title)
        .filter(
          (title): title is string => !!title
        ),
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: post.image?.alt || post.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function BlogDetailPage({
  params,
}: PageProps) {
  const { slug, locale } = await params;

  setRequestLocale(locale);

  const [post, popularBlogs] = await Promise.all([
    getPost(slug, locale),
    getPopularBlogs(locale),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <BlogPost
      post={post}
      popularBlogs={popularBlogs}
      locale={locale}
    />
  );
}
