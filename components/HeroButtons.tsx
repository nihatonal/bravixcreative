"use client";

import { getProjectsPath } from "@/lib/project-routes";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";

export default function HeroButtons() {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <Link
        href={getProjectsPath(locale)}
        className="group inline-flex min-h-[54px] items-center justify-center gap-4 rounded-xl bg-[#292521] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#b67c3c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {t("cta_1")}

        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>

      <Link
        href="#contact"
        className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl border border-[#c9bbaa] bg-white/50 px-7 py-3.5 text-sm font-semibold text-[#292521] transition-all duration-300 hover:border-[#b67c3c] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {t("cta_2")}

        <MessageSquare className="h-4 w-4 text-[#b67c3c]" />
      </Link>
    </div>
  );
}