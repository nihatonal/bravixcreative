"use client";
import { Quote, ArrowUpRight } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { REVIEW_API } from "@/lib/reviews";
import {
  testimonialsData,
  type TestimonialItem,
} from "@/constants/testimonialsData";

type ClientReview = {
  referenceId: number;
  clientName: string;
  company: string;
  language: "en" | "tr" | "ru";
  content: string;
  content_en?: string;
  content_tr?: string;
  content_ru?: string;
  rating?: number;
};

const sectionText = {
  en: {
    eyebrow: "BUILT ON TRUST",
    title: "Great projects. Lasting relationships.",
    subtitle:
      "Design, technology and meaningful partnerships across industries.",
    featured: "FEATURED COLLABORATION",
    projects: "Explore our work",
  },
  tr: {
    eyebrow: "GÜVENE DAYALI İŞ BİRLİĞİ",
    title: "Güçlü projeler. Kalıcı iş birlikleri.",
    subtitle:
      "Farklı sektörlerde tasarım, teknoloji ve değer yaratan iş birlikleri.",
    featured: "ÖNE ÇIKAN İŞ BİRLİĞİ",
    projects: "Projelerimizi keşfedin",
  },
  ru: {
    eyebrow: "ОСНОВАНО НА ДОВЕРИИ",
    title: "Сильные проекты. Долгосрочное сотрудничество.",
    subtitle:
      "Дизайн, технологии и плодотворное сотрудничество в разных отраслях.",
    featured: "ИЗБРАННЫЙ ПРОЕКТ",
    projects: "Наши проекты",
  },
} as const;

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

function ClientCard({
  item,
  locale,
  featured,
}: {
  item: TestimonialItem;
  locale: string;
  featured: boolean;
}) {
  return (
    <article
      className={`group flex h-full flex-col rounded-3xl border border-[#ded5ca] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-9 ${featured ? "bg-[#302923] text-white" : "bg-white text-[#302923]"}`}
    >
      <div className="mb-7 flex items-center justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#c28a49]">
          {item.service}
        </span>
        {item.approved && (
          <Quote
            aria-hidden="true"
            className="h-8 w-8 shrink-0 text-[#c28a49]"
            strokeWidth={1.4}
          />
        )}
      </div>
      {item.approved ? (
        <blockquote
          className={`mb-8 flex-1 leading-relaxed ${featured ? "text-xl md:text-2xl" : "text-base"}`}
        >
          “{item.content}”
        </blockquote>
      ) : (
        <p className="mb-8 flex-1 text-xl font-medium leading-relaxed">
          {item.projectType}
        </p>
      )}
      <div className="mt-auto flex items-center gap-4 border-t border-current/10 pt-5">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c28a49]/15 font-semibold text-[#c28a49]"
        >
          {item.company
            .split(/\s+/)
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold">{item.company}</h3>
          <p
            className={`text-sm ${featured ? "text-white/70" : "text-[#75695d]"}`}
          >
            {item.approved ? `${item.name} · ` : ""}
            {formatDate(item.date, locale)}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const requestedLocale = useLocale();
  const locale =
    requestedLocale === "tr" || requestedLocale === "ru"
      ? requestedLocale
      : "en";
  const t = sectionText[locale];
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(REVIEW_API, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => {
        if (Array.isArray(d.reviews)) setReviews(d.reviews);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  const items = testimonialsData[locale].map((item) => {
    const review = reviews.find(
      (r) => r.referenceId === item.id && r.company === item.company,
    );

    if (!review) return item;

    const quote =
      review[`content_${locale}`] ||
      (review.language === locale ? review.content : "");

    if (!quote) return item;

    return {
      ...item,
      name: review.clientName,
      content: quote,
      approved: true,
    };
  });
  const projectsPath = { en: "projects", tr: "projeler", ru: "proekty" }[
    locale
  ];
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-[#f8f5f0] px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-screen-xl">
        <header className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#a16b32]">
              <span className="h-px w-9 bg-[#a16b32]" />
              {t.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="text-4xl font-bold tracking-tight text-[#302923] md:text-5xl"
            >
              {t.title}
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-[#75695d]">
              {t.subtitle}
            </p>
          </div>
          <a
            href={`/${locale}/${projectsPath}`}
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#795126] hover:underline lg:self-end"
          >
            {t.projects}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </header>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <ClientCard item={item} locale={locale} featured={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
