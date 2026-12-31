
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Post } from "@/types/post";

type BlogHeaderProps = {
  posts: Post[];
};

const BlogHeader = ({ posts }: BlogHeaderProps) => {
  const t = useTranslations("blog");
  const locale = useLocale();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalizedQuery = query
      .trim()
      .toLocaleLowerCase(locale);

    if (normalizedQuery.length < 2) return [];

    return posts.filter((post) => {
      const searchableContent = [
        post.title,
        post.excerpt,
        post.category?.title,
        ...(post.tags ?? []).map((tag) => tag.title),
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase(locale);

      return searchableContent.includes(normalizedQuery);
    });
  }, [query, posts, locale]);

  return (
    <header className="editorial-container">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-4">

        {/* Editorial identity */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Bravix Insights
          </p>

          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("editorialDescription")}
          </p>
        </div>

        {/* Search */}
        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label={t("searchArticles")}
          aria-expanded={searchOpen}
          aria-controls="blog-search-panel"
          className="inline-flex items-center gap-3 rounded-full border border-border bg-background px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          {searchOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Search className="h-4 w-4" />
          )}

          <span>
            {searchOpen ? t("closeSearch") : t("searchArticles")}
          </span>
        </button>
      </div>

      {searchOpen && (
        <div
          id="blog-search-panel"
          className="border-b border-border py-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

            <input
              type="search"
              aria-label={t("searchArticles")}
              placeholder={t("searchPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 text-sm outline-none transition-colors focus:border-primary"
            />
          </div>

          {results.length > 0 && (
            <div className="mt-4 divide-y divide-border">
              {results.slice(0, 6).map((post) => (
                <Link
                  key={post._id}
                  href={`/${post.lang ?? locale}/blog/${post.slug}`}
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="group flex items-center justify-between gap-4 rounded-lg p-4 transition-colors hover:bg-secondary"
                >
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-semibold text-foreground">
                      {post.title}
                    </p>

                    {post.excerpt && (
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </Link>
              ))}
            </div>
          )}

          {query.trim().length > 1 && results.length === 0 && (
            <p className="mt-4 text-sm text-muted-foreground">
              {t("noSearchResults")}
            </p>
          )}
        </div>
      )}
    </header>
  );
};

export default BlogHeader;
