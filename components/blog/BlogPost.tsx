
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  Eye,
  List,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { portableTextComponents } from "./portableTextComponents";
import { urlFor } from "@/sanity/lib/image";
import BlogCard from "./BlogCard";
import ReadingProgress from "./ReadingProgress";
import TableOfContents, { type TocItem } from "./TableOfContents";
import BlogViewTracker from "@/components/blog/BlogViewTracker";
import type { Post } from "@/types/post";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://bravixcreative.com"
).replace(/\/+$/, "");

type PortableHeadingBlock = {
  _key?: string;
  _type: string;
  style?: "h2" | "h3";
  children?: Array<{ text?: string }>;
};

type Props = {
  post: Post;
  popularBlogs: Post[];
  locale: string;
};

function formatDate(date: string, locale: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

function extractHeadings(body: Post["body"]): TocItem[] {
  if (!Array.isArray(body)) return [];

  return body
    .map((block) => block as PortableHeadingBlock)
    .filter(
      (block) =>
        block._type === "block" &&
        !!block._key &&
        (block.style === "h2" || block.style === "h3")
    )
    .map(
      (block): TocItem => ({
        id: `heading-${block._key}`,
        text: (block.children ?? [])
          .map((child) => child.text ?? "")
          .join("")
          .trim(),
        level: block.style === "h2" ? 2 : 3,
      })
    )
    .filter((heading) => heading.text.length > 0);
}

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function BlogPost({
  post,
  popularBlogs,
  locale,
}: Props) {
  const t = useTranslations("blog");
  const nav = useTranslations("nav");

  const canonicalUrl =
    `${SITE_URL}/${locale}/blog/${post.slug}`;

  const imageUrl = post.image
    ? urlFor(post.image)
        .width(1600)
        .fit("max")
        .url()
    : null;

  const headings = extractHeadings(post.body);

  const publishedDate = post.publishedAt
    ? formatDate(post.publishedAt, locale)
    : null;

  const authorName =
    post.author?.name || "Bravix Creative";

  const relatedPosts = popularBlogs
    .filter(
      (blog) =>
        blog._id !== post._id &&
        blog.slug !== post.slug
    )
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    datePublished: post.publishedAt,
    inLanguage: locale,
    url: canonicalUrl,
    author: post.author?.name
      ? {
          "@type": "Person",
          name: post.author.name,
        }
      : {
          "@type": "Organization",
          name: "Bravix Creative",
          url: SITE_URL,
        },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Bravix Creative",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: nav("home"),
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: nav("blog"),
        item: `${SITE_URL}/${locale}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="min-w-0 bg-background pt-24 md:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />

      <ReadingProgress />

      {/* Article header */}
      <header className="relative">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-10">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground md:mb-14 md:text-sm"
          >
            <Link
              href={`/${locale}`}
              className="transition-colors hover:text-primary"
            >
              {nav("home")}
            </Link>

            <ChevronRight className="h-3 w-3 shrink-0" />

            <Link
              href={`/${locale}/blog`}
              className="transition-colors hover:text-primary"
            >
              {nav("blog")}
            </Link>

            <ChevronRight className="h-3 w-3 shrink-0" />

            <span
              aria-current="page"
              className="max-w-full truncate text-foreground sm:max-w-[480px]"
            >
              {post.title}
            </span>
          </nav>

          <div className="mx-auto max-w-5xl">

            {/* Editorial label */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] md:text-xs">
              <span className="h-px w-8 bg-primary" />

              <span className="text-primary">
                Bravix Insights
              </span>

              {post.category?.title && (
                <>
                  <span className="text-muted-foreground/50">
                    /
                  </span>

                  <span className="text-muted-foreground">
                    {post.category.title}
                  </span>
                </>
              )}
            </div>

            {/* Main heading */}
            <h1 className="break-words font-serif text-[clamp(2.1rem,4vw,4rem)] font-bold leading-[1.12] tracking-[-0.035em] text-foreground">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-xl md:leading-8">
                {post.excerpt}
              </p>
            )}

            {/* Author and article metadata */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-y border-border py-5 md:mt-10">

              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2B211B] font-serif text-sm font-bold text-[#D4B17D]">
                  BC
                </div>

                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold text-foreground">
                    {authorName}
                  </p>

                  {publishedDate && (
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="h-3 w-3 shrink-0" />

                      <time dateTime={post.publishedAt}>
                        {publishedDate}
                      </time>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground md:text-sm">
                {!!post.readingTime && (
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0" />

                    {post.readingTime} {t("read")}
                  </span>
                )}

                {typeof post.views === "number" && (
                  <span className="inline-flex items-center gap-2">
                    <Eye className="h-4 w-4 shrink-0" />

                    <BlogViewTracker
                      slug={post.slug}
                      initialViews={post.views}
                    />

                    {t("views")}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Article cover */}
          {imageUrl && (
            <figure className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-border/60 bg-muted/30 shadow-[0_12px_40px_rgba(36,31,28,0.07)] md:mt-10 md:rounded-3xl">
              <Image
                src={imageUrl}
                alt={post.image?.alt || post.title}
                width={1600}
                height={900}
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 1024px"
                className="block h-auto w-full"
              />
            </figure>
          )}
        </div>
      </header>

      {/* Main reading area */}
      <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:px-10">

        <div
          className={`grid items-start gap-12 ${
            headings.length > 0
              ? "lg:grid-cols-[minmax(0,1fr)_250px] xl:gap-16"
              : ""
          }`}
        >

          {/* Article content */}
          <article className="mx-auto w-full min-w-0 max-w-[780px]">

            {/* Mobile table of contents */}
            {headings.length > 0 && (
              <details className="group mb-10 rounded-xl border border-border bg-card p-5 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  <List className="h-4 w-4 text-primary" />

                  <span className="flex-1">
                    {t("articleContents")}
                  </span>

                  <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                </summary>

                <div className="mt-5 border-t border-border pt-4">
                  <TableOfContents items={headings} />
                </div>
              </details>
            )}

            <div className="prose prose-neutral max-w-none break-words text-[17px] leading-[1.85] dark:prose-invert md:text-[18px] prose-headings:scroll-mt-32 prose-headings:tracking-tight prose-h2:mb-5 prose-h2:mt-14 prose-h2:font-serif prose-h2:text-2xl prose-h2:font-bold md:prose-h2:text-[30px] prose-h3:mb-4 prose-h3:mt-9 prose-h3:text-xl prose-h3:font-semibold prose-p:my-5 prose-p:leading-[1.85] prose-a:break-words prose-a:font-medium prose-a:text-primary prose-a:underline-offset-4 prose-blockquote:border-primary prose-blockquote:font-serif prose-blockquote:text-xl prose-img:rounded-xl prose-pre:overflow-x-auto">

              <PortableText
                value={post.body ?? []}
                components={portableTextComponents}
              />

            </div>

            {/* Article tags */}
            {!!post.tags?.length && (
              <div className="mt-12 border-t border-border pt-7">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag.slug || tag.title}
                      className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {tag.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Conversion CTA */}
            <section className="relative mt-14 overflow-hidden rounded-2xl border border-[#594637] bg-[#2B211B] p-7 text-white md:rounded-3xl md:p-10">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C69A60]/15 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 right-5 select-none font-serif text-[180px] font-bold leading-none text-white/[0.025]"
              >
                BC
              </div>

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-[#D4B17D]" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B17D]">
                    Bravix Creative
                  </span>
                </div>

                <h2 className="mt-5 max-w-xl font-serif text-2xl font-bold leading-tight text-white md:text-3xl">
                  {t("articleCtaTitle")}
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
                  {t("articleCtaDescription")}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/${locale}/contact`}
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#C69A60] px-5 py-3.5 text-sm font-semibold text-[#2B211B] transition-colors hover:bg-[#D4B17D]"
                  >
                    {t("articleCtaButton")}

                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/${locale}/portfolio`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#D4B17D] transition-colors hover:text-white"
                  >
                    {t("articleCtaPortfolio")}

                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Back to blog */}
            <div className="mt-10">
              <Link
                href={`/${locale}/blog`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />

                {t("backToBlog")}
              </Link>
            </div>
          </article>

          {/* Desktop table of contents */}
          {headings.length > 0 && (
            <aside className="sticky top-28 hidden max-h-[calc(100vh-9rem)] self-start overflow-y-auto lg:block">
              <div className="border-l border-border pl-6">
                <TableOfContents items={headings} />
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* Related articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-muted/20">
          <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-8 md:py-20 lg:px-10">

            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Bravix Insights
                </span>

                <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {t("related")}
                </h2>
              </div>

              <Link
                href={`/${locale}/blog`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                {t("allArticles")}

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <BlogCard
                  key={relatedPost._id}
                  post={relatedPost}
                  variant="default"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
