import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/Project";
import type { Locale } from "@/i18n/routing";

import ProjectGalleryClient from "./ProjectGalleryClient";
import ScrollHomeLink from "@/components/ScrollHomeLink";

import { useTranslations } from "next-intl";
import { getProjectsPath } from "@/lib/project-routes";

interface ProjectDetailsProps {
  project: Project;
  locale: Locale;
}

function getIntroText(project: Project) {
  return (
    project.shortDescription ||
    project.description ||
    `${project.client} için geliştirilen proje detay sayfası.`
  );
}

export default function ProjectDetails({
  project,
  locale,
}: ProjectDetailsProps) {
  const introText = getIntroText(project);
  const t = useTranslations("projectDetail");

  const hasPlatformArchitecture =
    Boolean(project.platformArchitecture?.content);

  const hasPortalExperience =
    Boolean(project.personnelPortal?.content) ||
    Boolean(project.customerPortal?.content) ||
    Boolean(project.adminPanel?.content);

  const hasExperienceInfrastructure =
    Boolean(project.pwaExperience?.content) ||
    Boolean(project.growthInfrastructure?.content);

  return (
    <main className="px-2 pb-20 pt-24 lg:px-20">
      <div className="container mx-auto px-4">
        {/* Back to portfolio */}
        <div className="mb-8">
          <Link
            href={getProjectsPath(locale)}
            aria-label="Back to portfolio"
            className="inline-flex items-center justify-center gap-2 text-bvs-purple hover:underline"
          >
            <span>←</span> {t("all")}
          </Link>
        </div>

        {/* =========================================================
            HERO
        ========================================================= */}
        <header className="mb-12">
          {project.category && (
            <div className="mb-4">
              <span className="inline-flex rounded-full bg-bvs-lightPurple px-3 py-1 text-sm text-bvs-purple">
                {project.category}
              </span>
            </div>
          )}

          <h1 className="mb-5 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">
            {project.title}
          </h1>

          <p className="mb-6 max-w-3xl text-lg leading-8 text-gray-700 md:text-xl">
            {introText}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm md:text-base">
            {project.client && (
              <span className="text-gray-600">
                {t("client")}: <strong>{project.client}</strong>
              </span>
            )}

            {project.type && (
              <span className="text-gray-600">
                {t("type")}: <strong>{project.type}</strong>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} canlı siteyi aç`}
                className="inline-flex items-center gap-2 rounded-full bg-bvs-purple px-4 py-2 text-white transition-all hover:bg-bvs-darkPurple lg:ml-auto"
              >
                {project.viewLiveSite || "Canlı siteyi görüntüle"}
              </a>
            )}
          </div>
        </header>

        {/* =========================================================
            HERO IMAGE
        ========================================================= */}
        {project.images?.[0] && (
          <section className="my-12">
            <div className="mx-auto max-w-6xl">
              <div className="rounded-[32px] border border-black/5 bg-gradient-to-b from-[#faf8f5] to-[#f3eee7] shadow-xl md:p-10">
                <div className="relative mx-auto w-full max-w-5xl">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    width={2000}
                    height={1333}
                    className="h-auto w-full rounded-2xl object-contain drop-shadow-2xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            MAIN CONTENT + SIDEBAR
        ========================================================= */}
        <div className="grid gap-12 md:grid-cols-3">
          <article className="md:col-span-2">
            {/* =====================================================
                PROJECT OVERVIEW
            ===================================================== */}
            {project.description && (
              <section className="mb-10">
                <h2 className="mb-4 text-2xl font-bold">
                  {t("overview")}
                </h2>

                <p className="leading-8 text-gray-700">
                  {project.description}
                </p>
              </section>
            )}

            {/* =====================================================
                CHALLENGE
            ===================================================== */}
            {project.challenge && (
              <section className="mb-10">
                <h2 className="mb-4 text-2xl font-bold">
                  {t("challenge")}
                </h2>

                <p className="leading-8 text-gray-700">
                  {project.challenge}
                </p>
              </section>
            )}

            {/* =====================================================
                SOLUTION
            ===================================================== */}
            {project.solution && (
              <section className="mb-12">
                <h2 className="mb-4 text-2xl font-bold">
                  {t("solution")}
                </h2>

                <p className="leading-8 text-gray-700">
                  {project.solution}
                </p>
              </section>
            )}

            {/* =====================================================
                PLATFORM ARCHITECTURE
            ===================================================== */}
            {hasPlatformArchitecture && (
              <section className="mb-14 overflow-hidden rounded-[28px] border border-gray-100 bg-gradient-to-br from-[#faf8f5] to-[#f5f0e9] p-6 md:p-8">
                <div className="max-w-2xl">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-bvs-purple">
                    Platform Architecture
                  </span>

                  <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                    {project.platformArchitecture?.title}
                  </h2>

                  <p className="leading-8 text-gray-700">
                    {project.platformArchitecture?.content}
                  </p>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                      01
                    </span>

                    <h3 className="mt-3 text-lg font-bold">
                      {locale === "tr"
                        ? "Personel"
                        : locale === "ru"
                          ? "Персонал"
                          : "Staff"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {locale === "tr"
                        ? "Profil, etkinlik ve başvuru deneyimi"
                        : locale === "ru"
                          ? "Профиль, мероприятия и заявки"
                          : "Profiles, events and applications"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                      02
                    </span>

                    <h3 className="mt-3 text-lg font-bold">
                      {locale === "tr"
                        ? "Müşteri"
                        : locale === "ru"
                          ? "Клиент"
                          : "Customer"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {locale === "tr"
                        ? "Personel seçimi, kadro ve teklif"
                        : locale === "ru"
                          ? "Выбор персонала, команды и предложения"
                          : "Personnel selection, teams and quotations"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                      03
                    </span>

                    <h3 className="mt-3 text-lg font-bold">
                      {locale === "tr"
                        ? "Yönetim"
                        : locale === "ru"
                          ? "Администратор"
                          : "Admin"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {locale === "tr"
                        ? "Merkezi operasyon ve kontrol"
                        : locale === "ru"
                          ? "Централизованное управление"
                          : "Centralized operations and control"}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* =====================================================
                THREE USER EXPERIENCES
            ===================================================== */}
            {hasPortalExperience && (
              <section className="mb-14">
                {/* Personnel Portal */}
                {project.personnelPortal?.content && (
                  <div className="border-b border-gray-200 py-8 first:pt-0">
                    <div className="grid gap-5 md:grid-cols-[110px_1fr]">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                          01
                        </span>

                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-gray-400">
                          {locale === "tr"
                            ? "Personel"
                            : locale === "ru"
                              ? "Персонал"
                              : "Staff"}
                        </p>
                      </div>

                      <div>
                        <h2 className="mb-4 text-2xl font-bold">
                          {project.personnelPortal.title}
                        </h2>

                        <p className="leading-8 text-gray-700">
                          {project.personnelPortal.content}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Customer Portal */}
                {project.customerPortal?.content && (
                  <div className="border-b border-gray-200 py-8">
                    <div className="grid gap-5 md:grid-cols-[110px_1fr]">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                          02
                        </span>

                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-gray-400">
                          {locale === "tr"
                            ? "Müşteri"
                            : locale === "ru"
                              ? "Клиент"
                              : "Customer"}
                        </p>
                      </div>

                      <div>
                        <h2 className="mb-4 text-2xl font-bold">
                          {project.customerPortal.title}
                        </h2>

                        <p className="leading-8 text-gray-700">
                          {project.customerPortal.content}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Admin Panel */}
                {project.adminPanel?.content && (
                  <div className="py-8">
                    <div className="grid gap-5 md:grid-cols-[110px_1fr]">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                          03
                        </span>

                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-gray-400">
                          {locale === "tr"
                            ? "Operasyon"
                            : locale === "ru"
                              ? "Операции"
                              : "Operations"}
                        </p>
                      </div>

                      <div>
                        <h2 className="mb-4 text-2xl font-bold">
                          {project.adminPanel.title ||
                            t("adminPanelTitle")}
                        </h2>

                        <p className="leading-8 text-gray-700">
                          {project.adminPanel.content}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* =====================================================
                PWA + GROWTH INFRASTRUCTURE
            ===================================================== */}
            {hasExperienceInfrastructure && (
              <section className="mb-14 grid gap-5 md:grid-cols-2">
                {project.pwaExperience?.content && (
                  <div className="rounded-[24px] border border-gray-100 bg-gray-50 p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                      {locale === "tr"
                        ? "Mobil Deneyim"
                        : locale === "ru"
                          ? "Мобильный опыт"
                          : "Mobile Experience"}
                    </span>

                    <h2 className="mb-4 mt-3 text-xl font-bold">
                      {project.pwaExperience.title}
                    </h2>

                    <p className="leading-8 text-gray-700">
                      {project.pwaExperience.content}
                    </p>
                  </div>
                )}

                {project.growthInfrastructure?.content && (
                  <div className="rounded-[24px] border border-gray-100 bg-gray-50 p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                      {locale === "tr"
                        ? "Büyüme Altyapısı"
                        : locale === "ru"
                          ? "Инфраструктура роста"
                          : "Growth Infrastructure"}
                    </span>

                    <h2 className="mb-4 mt-3 text-xl font-bold">
                      {project.growthInfrastructure.title}
                    </h2>

                    <p className="leading-8 text-gray-700">
                      {project.growthInfrastructure.content}
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* =====================================================
                RESULTS
            ===================================================== */}
            {project.results && project.results.length > 0 && (
              <section className="mb-12">
                <h2 className="mb-5 text-2xl font-bold">
                  {t("results")}
                </h2>

                <ul className="grid gap-3 text-gray-700 sm:grid-cols-2">
                  {project.results.map((result, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bvs-purple"
                      />

                      <span className="leading-6">
                        {result}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* =====================================================
                PROJECT SCREENSHOTS
            ===================================================== */}
            {project.images?.length > 1 && (
              <section className="mb-12">
                <div className="mb-6">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-bvs-purple">
                    Case Study
                  </span>

                  <h2 className="text-2xl font-bold">
                    {t("images")}
                  </h2>
                </div>

                <ProjectGalleryClient
                  images={project.images.slice(1)}
                  projectTitle={project.title}
                />
              </section>
            )}

            {/* =====================================================
                TESTIMONIAL
            ===================================================== */}
            {project.testimonial && (
              <section className="mb-10 rounded-r-lg border-l-4 border-bvs-purple bg-gray-50 p-5">
                <h2 className="mb-4 text-2xl font-bold">
                  {t("clientComment")}
                </h2>

                <blockquote className="mb-3 italic text-gray-700">
                  &quot;{project.testimonial.content}&quot;
                </blockquote>

                <p className="font-semibold">
                  {project.testimonial.author}
                </p>

                <p className="text-sm text-gray-600">
                  {project.testimonial.company}
                </p>
              </section>
            )}

            {/* =====================================================
                FAQ
            ===================================================== */}
            {project.faq && project.faq.length > 0 && (
              <section className="mb-12">
                <div className="mb-6">
                  <h2 className="mb-2 text-2xl font-bold md:text-3xl">
                    {t("faqTitle")}
                  </h2>

                  <p className="leading-7 text-gray-600">
                    {t("faqText")}
                  </p>
                </div>

                <div className="space-y-4">
                  {project.faq.map((item, index) => (
                    <details
                      key={`${item.question}-${index}`}
                      open={index === 0}
                      className="group rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition-all open:shadow-md"
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                        <span className="text-base font-semibold leading-7 text-gray-900 md:text-lg">
                          {item.question}
                        </span>

                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bvs-lightPurple text-purple transition-transform duration-300 group-open:rotate-180">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </summary>

                      <div className="overflow-hidden">
                        <p className="pr-10 pt-4 leading-8 text-gray-700">
                          {item.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* =====================================================
                CONTACT CTA
            ===================================================== */}
            <section className="rounded-2xl bg-bvs-lightPurple p-6 md:p-8">
              <h2 className="mb-4 text-2xl font-bold">
                {t("contactTitle")}
              </h2>

              <p className="mb-5 leading-8 text-gray-700">
                {t("contactText")}
              </p>

              <ScrollHomeLink
                locale={locale}
                sectionId="contact"
                aria-label="Contact section"
                className="inline-flex items-center justify-center rounded-[10px] bg-bvs-purple px-6 py-3 text-white transition-colors hover:bg-bvs-purple/90"
              >
                {t("contactButton")}
              </ScrollHomeLink>
            </section>
          </article>

          {/* =======================================================
              SIDEBAR
          ======================================================= */}
          <aside className="relative">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-16">
              {project.technologies?.length > 0 && (
                <>
                  <h2 className="mb-4 text-lg font-bold">
                    {t("technologiesUsed")}
                  </h2>

                  <div className="mb-8 flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}

              {project.client && (
                <div className="mb-6">
                  <h3 className="mb-2 text-base font-semibold">
                    {t("client")}
                  </h3>

                  <p className="text-gray-600">
                    {project.client}
                  </p>
                </div>
              )}

              {project.category && (
                <div className="mb-6">
                  <h3 className="mb-2 text-base font-semibold">
                    {t("category")}
                  </h3>

                  <p className="text-gray-600">
                    {project.category}
                  </p>
                </div>
              )}

              {project.type && (
                <div className="mb-6">
                  <h3 className="mb-2 text-base font-semibold">
                    {t("type")}
                  </h3>

                  <p className="text-gray-600">
                    {project.type}
                  </p>
                </div>
              )}

              {project.industry && (
                <div className="mb-6">
                  <h3 className="mb-2 text-base font-semibold">
                    {t("industry")}
                  </h3>

                  <p className="text-gray-600">
                    {project.industry}
                  </p>
                </div>
              )}

              {project.serviceType && (
                <div className="mb-8">
                  <h3 className="mb-2 text-base font-semibold">
                    {t("serviceType")}
                  </h3>

                  <p className="text-gray-600">
                    {project.serviceType}
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-gray-50 p-4">
                <h3 className="mb-3 text-lg font-bold">
                  {t("title")}
                </h3>

                <p className="mb-4 text-gray-600">
                  {t("text")}
                </p>

                <ScrollHomeLink
                  locale={locale}
                  sectionId="contact"
                  aria-label="Contact section"
                  className="block w-full rounded-[8px] bg-bvs-purple py-3 text-center text-white transition-colors hover:bg-bvs-purple/90"
                >
                  {t("contactButton")}
                </ScrollHomeLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}