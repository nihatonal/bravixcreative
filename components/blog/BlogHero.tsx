import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { Post } from "@/types/post";
import { Clock, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface BlogHeroProps {
  post: Post;
}

const BlogHero = ({ post }: BlogHeroProps) => {
  const t = useTranslations("blog");
  const locale = useLocale();

  const imageUrl = post.image
    ? urlFor(post.image).width(1600).fit("max").url()
    : null;

  const href = `/${post.lang ?? locale}/blog/${post.slug}`;

  return (
    <section className="editorial-container blog-hero">
      <div
        className={`grid items-center gap-8 ${
          imageUrl
            ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-14"
            : "grid-cols-1"
        }`}
      >
        {/* Article content */}
        <div className="min-w-0 hero-enter">

          {/* Featured label */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              {t("featuredArticle")}
            </span>
          </div>

          {/* Category */}
          {post.category?.title && (
            <span className="mb-4 inline-block rounded-full border border-border px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {post.category.title}
            </span>
          )}

          {/* Title */}
          <h1 className="blog-hero-title break-words font-serif font-bold tracking-tight text-foreground">
            {post.title}
          </h1>

          {/* Description */}
          {post.excerpt && (
            <p className="blog-hero-description mt-4 max-w-xl break-words text-muted-foreground">
              {post.excerpt}
            </p>
          )}

          {/* Article metadata */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                B&C
              </div>

              <span className="text-sm font-medium text-foreground">
                {post.author?.name ?? "Bravix Creative"}
              </span>
            </div>

            {Boolean(post.readingTime) && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 shrink-0" />

                <span>
                  {post.readingTime} {t("read")}
                </span>
              </div>
            )}
          </div>

          {/* CTA */}
          <Link
            href={href}
            className="group mt-6 inline-flex items-center gap-4 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:opacity-90"
          >
            {t("readArticle")}

            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Featured image */}
        {imageUrl && (
          <Link
            href={href}
            aria-label={post.title}
            className="group relative block min-w-0 hero-enter-delayed"
          >
            <div className="blog-hero-media relative mx-auto w-full overflow-hidden rounded-2xl bg-secondary/30 shadow-sm ring-1 ring-border">

              <Image
                src={imageUrl}
                alt={post.image?.alt || post.title}
                fill
                priority
                unoptimized
                sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 55vw, 780px"
                className="object-contain"
              />

              <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-black/70">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>
          </Link>
        )}
      </div>
    </section>
  );
};

export default BlogHero;