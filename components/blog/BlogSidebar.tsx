
"use client";

import { useState, type FormEvent } from "react";
import BlogCard from "./BlogCard";
import {
  ArrowRight,
  Mail,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { Post } from "@/types/post";
import { useTranslations } from "next-intl";
import { toast } from "@hooks/toast";
import axios from "axios";

type BlogSidebarProps = {
  popular: Post[];
  latest: Post[];
  categories: string[];
  tags: string[];
};

type SubscriptionStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";

const API_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "https://bravix-server.vercel.app"
).replace(/\/+$/, "");

const BlogSidebar = ({
  popular,
  latest,
  categories,
  tags,
}: BlogSidebarProps) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] =
    useState<SubscriptionStatus>("idle");

  const t = useTranslations("blog");

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "loading") return;

    const normalizedEmail = email.trim();

    if (!normalizedEmail) return;

    setStatus("loading");

    try {
      const response = await axios.post(
        `${API_URL}/api/newsletter`,
        { email: normalizedEmail },
        { timeout: 15000 }
      );

      if (
        response.data?.ok === false ||
        response.data?.success === false
      ) {
        throw new Error("Subscription failed");
      }

      setStatus("success");
      setEmail("");

      toast({
        title: t("newsletterSuccessTitle"),
        description: t("newsletterSuccess"),
      });
    } catch (error) {
      console.error("Newsletter subscription failed:", error);

      setStatus("error");

      toast({
        title: t("newsletterErrorTitle"),
        description: t("newsletterError"),
      });
    }
  };

  const popularPosts = popular.slice(0, 5);

  const latestPosts = latest
    .filter(
      (post) =>
        !popularPosts.some((item) => item._id === post._id)
    )
    .slice(0, 3);

  return (
    <div className="space-y-10">

      {/* Premium newsletter */}
      <section className="relative overflow-hidden rounded-2xl border border-[#594637] bg-[#2B211B] p-6 text-white md:p-7">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#B78A50]/20 blur-3xl"
        />

        <div className="relative">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#B78A50]/40 bg-white/5 text-[#D4B17D]">
            <Mail className="h-5 w-5" />
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4B17D]">
            Bravix Insights
          </p>

          <h3 className="mt-3 font-serif text-2xl font-bold leading-tight text-white">
            {t("cta_title")}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {t("cta_text")}
          </p>

          {status === "success" ? (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4B17D]" />

              <p className="text-sm leading-relaxed text-white/90">
                {t("newsletterSuccess")}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-6 space-y-3"
            >
              <input
                type="email"
                name="email"
                autoComplete="email"
                aria-label={t("newsletterEmail")}
                placeholder={t("newsletterEmail")}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);

                  if (status === "error") {
                    setStatus("idle");
                  }
                }}
                disabled={status === "loading"}
                required
                maxLength={254}
                className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#D4B17D] disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#C69A60] px-4 py-3.5 text-sm font-semibold text-[#2B211B] transition-colors hover:bg-[#D4B17D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("newsletterSubmitting")}
                  </>
                ) : (
                  <>
                    {t("cta_button")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2 text-xs text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {t("newsletterError")}
                </div>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Popular articles */}
      {popularPosts.length > 0 && (
        <section>
          <div className="mb-5 flex items-center gap-3">
            <h3 className="font-serif text-xl font-bold text-foreground">
              {t("popular")}
            </h3>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="divide-y divide-border">
            {popularPosts.map((post, index) => (
              <div
                key={post._id}
                className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="w-6 shrink-0 font-serif text-lg font-medium text-primary/70"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <BlogCard post={post} variant="compact" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-3">
            <h3 className="font-serif text-xl font-bold text-foreground">
              {t("categories")}
            </h3>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="divide-y divide-border">
            {categories.map((category) => (
              <div
                key={category}
                className="flex items-center gap-3 py-3 text-sm text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                <span className="break-words">{category}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Topics */}
      {tags.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-3">
            <h3 className="font-serif text-xl font-bold text-foreground">
              {t("topics")}
            </h3>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="max-w-full break-words rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Latest articles */}
      {latestPosts.length > 0 && (
        <section>
          <div className="mb-5 flex items-center gap-3">
            <h3 className="font-serif text-xl font-bold text-foreground">
              {t("latest")}
            </h3>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="divide-y divide-border">
            {latestPosts.map((post) => (
              <div
                key={post._id}
                className="py-4 first:pt-0 last:pb-0"
              >
                <BlogCard post={post} variant="compact" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogSidebar;
