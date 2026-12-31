import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogHero from "@/components/blog/BlogHero";
import BlogCard from "@/components/blog/BlogCard";
import BlogSidebar from "@/components/blog/BlogSidebar";
import type { Post } from "@/types/post";
import { setRequestLocale } from "next-intl/server";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

type ApiResponse<T> = {
  ok: boolean;
  data: T;
  error?: string;
};

const fetchURL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "https://bravix-server.vercel.app";
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bravixcreative.com";
async function fetchFromApi<T>(path: string): Promise<T> {
  const res = await fetch(`${fetchURL}${path}`, {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${path}`);
  }

  const json: ApiResponse<T> = await res.json();

  if (!json.ok) {
    throw new Error(json.error || `API response not ok: ${path}`);
  }

  return json.data;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.blog" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${baseUrl}/${locale}/blog`,
      languages: {
        tr: `${baseUrl}/tr/blog`,
        en: `${baseUrl}/en/blog`,
        ru: `${baseUrl}/ru/blog`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${baseUrl}/${locale}/blog`,
      type: "website",
      images: [`${baseUrl}/og/blog.jpg`],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [`${baseUrl}/og/blog.jpg`],
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });

  const [posts, featured, latest, popular] = await Promise.all([
    fetchFromApi<Post[]>(`/api/posts?lang=${locale}`),
    fetchFromApi<Post[]>(`/api/featured-blogs?lang=${locale}`),
    fetchFromApi<Post[]>(`/api/latest-blogs?lang=${locale}`),
    fetchFromApi<Post[]>(`/api/popular-blogs?lang=${locale}`),
  ]);

  const featuredPost = featured[0] ?? posts[0];

  const remainingPosts = posts.filter(
    (post) => post.slug !== featuredPost?.slug,
  );

  const categoryList: string[] = Array.from(
    new Set(
      posts
        .map((post: Post) => post.category?.title)
        .filter((title: string | undefined): title is string => !!title),
    ),
  );

  const tagList: string[] = Array.from(
    new Set(
      posts
        .flatMap((post: Post) => post.tags ?? [])
        .map((tag: { title?: string }) => tag.title)
        .filter((title: string | undefined): title is string => !!title),
    ),
  );

  if (posts.length === 0) {
    return (
      <div className="h-[480px] flex items-center justify-center">Blog yok</div>
    );
  }

  return (
   <main className="relative mx-auto pt-20">
      <BlogHeader posts={posts} />

      {featuredPost && <BlogHero post={featuredPost} />}

      <section className="editorial-container">
        <div className="h-px w-full bg-border" />
      </section>

      <section className="editorial-container py-10 md:py-12">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-14">
          {/* Articles */}
          <div className="min-w-0">
            <div className="mb-8 flex items-center gap-5">
              <h2 className="shrink-0 font-serif text-2xl font-bold text-foreground md:text-3xl">
                {t("latestArticles")}
              </h2>

              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {remainingPosts.map((post: Post) => (
                <div key={post._id} className="min-w-0 animate-fade-up">
                  <BlogCard post={post} variant="default" />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0">
            <BlogSidebar
              popular={popular}
              latest={latest}
              categories={categoryList}
              tags={tagList}
            />
          </aside>
        </div>
      </section>
    </main>
  );
}
