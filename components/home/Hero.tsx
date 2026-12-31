import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, Code2, Layers3, ShoppingBag } from "lucide-react";
import { getPortfolioCardProjects } from "@/lib/portfolio";
import HeroButtons from "../HeroButtons";

const HERO_PROJECT_IDS = {
  primary: "1016",
  secondary: "1015",
  // LUMBIA projesinin gerçek ID değerini gir.
  ecommerce: "1014",
};

export default async function Hero() {
  const locale = await getLocale();
  const t = await getTranslations("hero");

  const projects = getPortfolioCardProjects(locale);

  const primary = projects.find(
    (project) => String(project.id) === HERO_PROJECT_IDS.primary
  );

  const secondary = projects.find(
    (project) => String(project.id) === HERO_PROJECT_IDS.secondary
  );

  const ecommerce = projects.find(
    (project) => String(project.id) === HERO_PROJECT_IDS.ecommerce
  );

  const showcaseProjects = [primary, secondary, ecommerce].filter(
    (project): project is NonNullable<typeof project> =>
      project !== undefined
  );

  const capabilities = [
    { icon: Code2, label: t("capabilities.software") },
    { icon: Layers3, label: t("capabilities.web") },
    { icon: ShoppingBag, label: t("capabilities.ecommerce") },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#faf8f5]"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#d8a66d]/15 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#b8a28b]/20 blur-[100px]" />
        <div className="hero-grid absolute inset-0 opacity-40" />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-28 md:px-10 lg:px-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">

          {/* Left content */}
          <div className="hero-enter min-w-0">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9c9b7] bg-white/70 px-4 py-2 text-xs font-semibold tracking-wider text-[#806343]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bc8546] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#bc8546]" />
              </span>

              {t("eyebrow")}
            </div>

            <h1 className="max-w-3xl text-[clamp(2.6rem,4.5vw,4.8rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#292521]">
              {t("title.part1")}{" "}
              <span className="text-[#b67c3c]">
                {t("title.part2")}
              </span>{" "}
              {t("title.part3")}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#6c6259] md:text-lg">
              {t("description")}
            </p>

            <HeroButtons />

            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3">
              {capabilities.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs font-medium text-[#75695d]"
                >
                  <Icon className="h-4 w-4 text-[#b67c3c]" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Project showcase */}
          <div className="hero-enter-delayed relative min-w-0">
            <div className="rounded-[28px] border border-[#ded5ca] bg-white/60 p-3 shadow-[0_25px_80px_-30px_rgba(65,45,25,0.3)] backdrop-blur-sm md:p-4">

              <div className="mb-4 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#b67c3c]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#806343]">
                    {t("showcase")}
                  </span>
                </div>

                <span className="text-xs text-[#96897b]">
                  BRAVIX®
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {showcaseProjects.map((project, index) => (
                  <Link
                    key={project.id}
                    href={`/${locale}/projects/${project.slug}`}
                    className={`group relative block overflow-hidden rounded-2xl bg-[#e9e2d9] ${
                      index === 0
                        ? "col-span-2 aspect-[16/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.coverImage || project.image}
                      alt={project.title}
                      fill
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? "(max-width: 1024px) 90vw, 45vw"
                          : "(max-width: 1024px) 45vw, 23vw"
                      }
                      className="object-cover transition-transform duration-700 scale-105 motion-safe:group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-3 md:p-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white md:text-base">
                          {project.title.split(" — ")[0]}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-white/75 md:text-xs">
                          {project.category}
                        </p>
                      </div>

                      <div className="shrink-0 rounded-full border border-white/30 bg-white/15 p-2 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between px-2">
                <span className="text-xs text-[#85786a]">
                  {t("showcaseCaption")}
                </span>

                <span className="text-xs font-semibold text-[#b67c3c]">
                  01 — 03
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Technology strip */}
        <div className="mt-16 border-t border-[#ded5ca] py-8 lg:mt-20">
          <p className="mb-6 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96897b]">
            {t("technologies")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 text-[#75695d] md:gap-x-14">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Shopify",
              "Supabase",
              "Vercel",
            ].map((technology) => (
              <span
                key={technology}
                className="text-base font-semibold tracking-tight transition-colors hover:text-[#b67c3c] md:text-xl"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}