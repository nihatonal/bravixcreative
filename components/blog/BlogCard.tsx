
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowUpRight, ImageIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Post } from "@/types/post";
import { urlFor } from "@/sanity/lib/image";

interface BlogCardProps {
  post: Post;
  index?: number;
  variant?: "default" | "large" | "compact" | "service";
}

export default function BlogCard({
  post,
  index = 0,
  variant,
}: BlogCardProps) {
  const locale = useLocale();
  const t = useTranslations("blog");

  const resolvedVariant =
    variant ?? (index === 0 ? "large" : "compact");

  const isCompact = resolvedVariant === "compact";
  const isLarge = resolvedVariant === "large";
  const isService = resolvedVariant === "service";

  const imageWidth = isCompact ? 240 : isLarge ? 1440 : 960;

  const imageUrl = post.image
    ? urlFor(post.image)
        .width(imageWidth)
        .fit("max")
        .url()
    : null;

  const category = post.category?.title;
  const authorName = post.author?.name || "Bravix Creative";
  const readingTime = post.readingTime || 0;

  const date = post.publishedAt
    ? new Date(post.publishedAt)
    : null;

  const publishedDate =
    date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
          timeZone: "UTC",
        }).format(date)
      : null;

  const href = `/${post.lang ?? locale}/blog/${post.slug}`;

  // Compact cards: sidebar and related articles
  if (isCompact) {
    return (
      <Link
        href={href}
        className="group flex items-start gap-3.5"
      >
        <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.image?.alt || post.title}
              fill
              sizes="80px"
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageIcon className="h-5 w-5 text-muted-foreground/40" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="line-clamp-3 break-words font-serif text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {post.title}
          </p>

          {readingTime > 0 && (
            <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3 shrink-0" />
              {readingTime} {t("read")}
            </p>
          )}
        </div>
      </Link>
    );
  }

  // Default, large and service cards
  return (
    <Link
      href={href}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article
        className={`flex h-full flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
          isService
            ? "rounded-[28px] border-[#E2D5CA] bg-white/80 hover:bg-white"
            : "rounded-2xl border-border bg-card"
        }`}
      >
        {/* Cover image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.image?.alt || post.title}
              fill
              sizes={
                isLarge
                  ? "(max-width: 768px) 100vw, 65vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 35vw"
              }
              unoptimized
              className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
            </div>
          )}

          <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Article content */}
        <div
          className={`flex flex-1 flex-col ${
            isLarge ? "p-6 md:p-8" : "p-5 md:p-6"
          }`}
        >
          {category && (
            <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              {category}
            </span>
          )}

          {isLarge ? (
            <h2 className="break-words font-serif text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">
              {post.title}
            </h2>
          ) : (
            <h3
              className={`line-clamp-3 break-words leading-snug transition-colors group-hover:text-primary ${
                isService
                  ? "text-xl font-semibold text-bvs-logoText"
                  : "font-serif text-xl font-bold text-foreground"
              }`}
            >
              {post.title}
            </h3>
          )}

          {post.excerpt && (
            <p
              className={`mt-3 text-sm leading-relaxed text-muted-foreground ${
                isLarge ? "line-clamp-3" : "line-clamp-2"
              }`}
            >
              {post.excerpt}
            </p>
          )}

          <div className="flex-1" />

          {/* Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
            {!isService && (
              <span className="font-medium text-foreground">
                {authorName}
              </span>
            )}

            {publishedDate && (
              <span>{publishedDate}</span>
            )}

            {readingTime > 0 && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3 shrink-0" />
                {readingTime} {t("read")}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs font-semibold text-primary">
              {t("readArticle")}
            </span>

            <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>
      </article>
    </Link>
  );
}
