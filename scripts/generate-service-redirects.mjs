import fs from "node:fs";
import path from "node:path";

const siteUrl = "https://bravixcreative.com";

const locales = ["en", "tr", "ru"];

const projectSections = {
  en: "projects",
  tr: "projeler",
  ru: "proekty",
};

const projectSlugMapping = {
  "1001": {
    tr: "apart-otel-web-sitesi-ve-yonetici-paneli",
    en: "apartment-hotel-website-and-admin-panel",
    ru: "veb-sayt-apart-otelya-i-administrativnaya-panel",
  },

  "1002": {
    tr: "bag-yatirim-web-sitesi",
    en: "vineyard-investment-website",
    ru: "veb-sayt-investiciy-v-vinodelni",
  },

  "1003": {
    tr: "the-glass-hut-kabin-tanitim-sitesi",
    en: "the-glass-hut-cabin-website",
    ru: "the-glass-hut-sayt-dlya-steklyannogo-domika",
  },

  "1004": {
    tr: "mindfulness-uygulama-tanitim-sitesi",
    en: "mindfulness-app-landing-page",
    ru: "mindfulness-app-landing-page",
  },

  "1005": {
    tr: "yaratici-akis-paneli-arayuzu",
    en: "creative-flow-dashboard",
    ru: "panel-upravleniya-creator-flow",
  },

  "1006": {
    tr: "fast-food-restoran-web-sitesi",
    en: "fast-food-restaurant-website",
    ru: "sayt-fastfud-restorana",
  },

  "1007": {
    tr: "ta-travel-web-sitesi",
    en: "ta-travel-web-site",
    ru: "ta-travel-vebsayt",
  },

  "1008": {
    tr: "flora-adinda-peyzaj-web-sitesi",
    en: "flora-adinda-landscape-design-website",
    ru: "flora-adinda-landshaftnyy-veb-sayt",
  },

  "1009": {
    tr: "mira-bistro-dijital-restoran-sistemi",
    en: "mira-bistro-digital-restaurant-system",
    ru: "tsifrovaya-restorannaya-sistema-mira-bistro",
  },

  "1010": {
    tr: "erzenler-et-sofrasi-dijital-restoran-sistemi",
    en: "erzenler-et-sofrasi-digital-restaurant-system",
    ru: "tsifrovaya-restorannaya-sistema-erzenler-et-sofrasi",
  },

  "1011": {
    tr: "lumea-premium-shopify-cilt-bakim-magazasi",
    en: "lumea-premium-shopify-skincare-store",
    ru: "lumea-premium-shopify-magazin-kosmetiki",
  },

  "1012": {
    tr: "lumbia-shopify-fashion-store",
    en: "lumbia-shopify-fashion-store",
    ru: "lumbia-shopify-fashion-store",
  },
};

/**
 * Manuel redirectler:
 * - eski service URL'leri
 * - projects ana sayfa isim değişiklikleri
 * - değişen blog slugları
 */
const manualRedirects = [
  // =========================================================
  // SERVICES - TR
  // =========================================================

  {
    from: "/tr/services/web-development/",
    to: "/tr/hizmetler/web-gelistirme/",
    lang: "tr",
  },
  {
    from: "/tr/services/ecommerce-development/",
    to: "/tr/hizmetler/eticaret-gelistirme/",
    lang: "tr",
  },
  {
    from: "/tr/services/ui-ux-design/",
    to: "/tr/hizmetler/ui-ux-tasarimi/",
    lang: "tr",
  },
  {
    from: "/tr/services/seo-optimization/",
    to: "/tr/hizmetler/seo-optimizasyonu/",
    lang: "tr",
  },
  {
    from: "/tr/services/website-maintenance/",
    to: "/tr/hizmetler/website-bakimi/",
    lang: "tr",
  },

  // =========================================================
  // SERVICES - RU
  // =========================================================

  {
    from: "/ru/services/web-development/",
    to: "/ru/uslugi/razrabotka-saytov/",
    lang: "ru",
  },
  {
    from: "/ru/services/ecommerce-development/",
    to: "/ru/uslugi/razrabotka-internet-magazinov/",
    lang: "ru",
  },
  {
    from: "/ru/services/ui-ux-design/",
    to: "/ru/uslugi/ui-ux-dizayn/",
    lang: "ru",
  },
  {
    from: "/ru/services/seo-optimization/",
    to: "/ru/uslugi/seo-optimizatsiya/",
    lang: "ru",
  },
  {
    from: "/ru/services/website-maintenance/",
    to: "/ru/uslugi/podderzhka-sayta/",
    lang: "ru",
  },

  // =========================================================
  // PROJECT LIST PAGE
  // =========================================================

  {
    from: "/tr/projects/",
    to: "/tr/projeler/",
    lang: "tr",
  },
  {
    from: "/ru/projects/",
    to: "/ru/proekty/",
    lang: "ru",
  },

  // =========================================================
  // BLOG
  // =========================================================

  {
    from: "/en/blog/next-js-seo-guide-2026-boost-performance-and-rankings/",
    to: "/en/blog/the-2026-nextjs-seo-guide-ai-search-optimization/",
    lang: "en",
  },
  {
    from: "/tr/blog/nextjs-16-ve-2026-seo-stratejiler/",
    to: "/tr/blog/nextjs-seo-rehberi-2026-performans-ve-siralama/",
    lang: "tr",
  },
];

/**
 * Eski proje URL'lerini otomatik üret.
 *
 * Eski:
 * /tr/projects/slug/1001/
 *
 * Yeni:
 * /tr/projeler/slug/
 *
 * Ayrıca geçiş sırasında kullanılmış olabilecek:
 * /tr/projects/slug/
 *
 * adresini de yeni URL'ye gönderiyoruz.
 */
function generateProjectRedirects() {
  const redirects = [];

  for (const [projectId, slugs] of Object.entries(projectSlugMapping)) {
    for (const locale of locales) {
      const slug = slugs[locale];

      if (!slug) continue;

      const newSection = projectSections[locale];

      const newPath = `/${locale}/${newSection}/${slug}/`;

      // -------------------------------------------------------
      // 1. Çok eski yapı:
      // /locale/projects/slug/id/
      // -------------------------------------------------------

      redirects.push({
        from: `/${locale}/projects/${slug}/${projectId}/`,
        to: newPath,
        lang: locale,
      });

      // -------------------------------------------------------
      // 2. ID kaldırıldıktan sonra ama section lokalize
      // edilmeden önce kullanılmış olabilecek yapı.
      //
      // TR:
      // /tr/projects/slug/ -> /tr/projeler/slug/
      //
      // RU:
      // /ru/projects/slug/ -> /ru/proekty/slug/
      //
      // EN zaten projects kullandığı için aynı URL olur.
      // -------------------------------------------------------

      if (newSection !== "projects") {
        redirects.push({
          from: `/${locale}/projects/${slug}/`,
          to: newPath,
          lang: locale,
        });
      }
    }
  }

  return redirects;
}

const redirects = [
  ...manualRedirects,
  ...generateProjectRedirects(),
];

function normalizePath(value) {
  if (!value.startsWith("/")) {
    value = `/${value}`;
  }

  if (!value.endsWith("/")) {
    value = `${value}/`;
  }

  return value;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createRedirectHtml({ to, lang }) {
  const normalizedTarget = normalizePath(to);
  const absoluteUrl = `${siteUrl}${normalizedTarget}`;

  return `<!doctype html>
<html lang="${escapeHtml(lang)}">
  <head>
    <meta charset="utf-8" />

    <meta name="robots" content="noindex,follow" />

    <title>Redirecting...</title>

    <link
      rel="canonical"
      href="${escapeHtml(absoluteUrl)}"
    />

    <meta
      http-equiv="refresh"
      content="0; url=${escapeHtml(absoluteUrl)}"
    />

    <script>
      window.location.replace(${JSON.stringify(normalizedTarget)});
    </script>
  </head>

  <body>
    <p>
      Redirecting to
      <a href="${escapeHtml(absoluteUrl)}">
        ${escapeHtml(absoluteUrl)}
      </a>
    </p>
  </body>
</html>
`;
}

function removeDuplicates(items) {
  const map = new Map();

  for (const item of items) {
    const normalizedFrom = normalizePath(item.from);
    const normalizedTo = normalizePath(item.to);

    // Kendine redirect üretme.
    if (normalizedFrom === normalizedTo) {
      continue;
    }

    map.set(normalizedFrom, {
      ...item,
      from: normalizedFrom,
      to: normalizedTo,
    });
  }

  return [...map.values()];
}

function main() {
  const outDir = path.resolve(process.cwd(), "out");

  if (!fs.existsSync(outDir)) {
    console.error("");
    console.error("❌ out folder not found.");
    console.error("");
    console.error(
      "Run Next.js build/export BEFORE generating redirects.",
    );
    console.error("");

    process.exit(1);
  }

  const uniqueRedirects = removeDuplicates(redirects);

  let created = 0;

  for (const redirect of uniqueRedirects) {
    const relativePath = redirect.from.replace(/^\/|\/$/g, "");

    const dir = path.join(outDir, relativePath);

    fs.mkdirSync(dir, {
      recursive: true,
    });

    const filePath = path.join(dir, "index.html");

    fs.writeFileSync(
      filePath,
      createRedirectHtml(redirect),
      "utf8",
    );

    created += 1;

    console.log(
      `✓ ${redirect.from} -> ${redirect.to}`,
    );
  }

  console.log("");
  console.log(
    `✅ Generated ${created} static redirect pages.`,
  );
  console.log("");
}

main();