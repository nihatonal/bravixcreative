
import Image from "next/image";
import Link from "next/link";
import { Clock, Eye, ImageIcon } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";
import { useTranslations } from "next-intl";

type BlogImage = {
  alt?: string;
  asset?: {
    _ref?: string;
    _type?: string;
  };
  _type?: string;
};

type BlogCardPost = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  readingTime?: number;
  views?: number;
  image?: BlogImage;
  categories?: {
    title?: string;
    slug?: string;
  }[];
};

type Props = {
  title: string;
  posts: BlogCardPost[];
  locale: string;
  lang?: "tr" | "en" | "ru";
};

function formatDate(date: string, locale: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

export default function BlogSidebarCard({
  title,
  posts,
  locale,
  lang,
}: Props) {
  const t = useTranslations("blog");
  const dateLocale = lang ?? locale;

  if (!posts.length) return null;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 md:p-6">

      <div className="mb-5 flex items-center gap-3">
        <h2 className="font-serif text-xl font-bold text-foreground">
          {title}
        </h2>

        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="divide-y divide-border">
        {posts.map((post) => {
          const imageUrl = post.image
            ? urlFor(post.image)
                .width(320)
                .fit("max")
                .url()
            : null;

          const publishedDate = post.publishedAt
            ? formatDate(post.publishedAt, dateLocale)
            : null;

          return (
            <article
              key={post._id}
              className="py-4 first:pt-0 last:pb-0"
            >
              <Link
                href={`/${locale}/blog/${post.slug}`}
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
                  <h3 className="line-clamp-3 break-words font-serif text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>

                  {publishedDate && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {publishedDate}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    {!!post.readingTime && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 shrink-0" />
                        {post.readingTime} {t("read")}
                      </span>
                    )}

                    {typeof post.views === "number" && (
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3 shrink-0" />

                        {new Intl.NumberFormat(dateLocale, {
                          notation: "compact",
                        }).format(post.views)}

                        <span className="sr-only">
                          {t("views")}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
