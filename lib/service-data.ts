import type { Locale } from "../i18n/routing";

export type CaseStudy = {
  title: string;
  href: string;
  serviceType: string;
  industry: string;
  summary: string;
  image: string;
};

export type ServiceSlug =
  | "web-development"
  | "ecommerce-development"
  | "ui-ux-design"
  | "seo-optimization"
  | "website-maintenance"
  | "restaurant-digital-solutions";

const caseStudiesByLocaleAndService: Record<
  Locale,
  Partial<Record<ServiceSlug, CaseStudy[]>>
> = {
  en: {
    "web-development": [
      {
        title: "TA-Travel Website",
        href: "/en/projects/ta-travel-web-site",
        serviceType: "Corporate Website Development",
        image: "/images/projects/ta-travel_home.webp",
        industry: "Tourism",
        summary:
          "Modern tourism platform with admin panel, multilingual structure, and scalable architecture.",
      },
      {
        title: "Apartment Hotel Website",
        href: "/en/projects/apartment-hotel-website-and-admin-panel",
        serviceType: "Hotel Website Development",
        image: "/images/projects/monihomes_story.webp",
        industry: "Hospitality",
        summary:
          "A conversion-focused hospitality website supported by a practical admin experience.",
      },
      {
        title: "Fast Food Restaurant Website",
        href: "/en/projects/fast-food-restaurant-website",
        serviceType: "Restaurant Website Development",
        image: "/images/projects/quickbite.webp",
        industry: "Food & Beverage",
        summary:
          "Fast, mobile-oriented website experience tailored for modern restaurant brands.",
      },
    ],

    "ecommerce-development": [
      {
        title: "Fast Food Restaurant Website",
        href: "/en/projects/fast-food-restaurant-website",
        serviceType: "E-commerce / Ordering Experience",
        image: "/images/projects/quickbite.webp",
        industry: "Food & Beverage",
        summary:
          "A streamlined ordering-focused experience designed for modern restaurant brands.",
      },
      {
        title: "LUMEA — Premium Shopify Skincare Store",
        href: "/en/projects/lumea-premium-shopify-skincare-store",
        serviceType: "Shopify Design & Development",
        image: "/images/projects/lumea/lumea-cover.webp",
        industry: "Beauty & Skincare",
        summary:
          "A premium Shopify storefront combining custom design, product discovery, mobile-first UX, and conversion-focused shopping flows.",
      },
      {
        title: "LUMBIA — Shopify Fashion Store Redesign",
        href: "/en/projects/lumbia-shopify-fashion-store",
        serviceType: "Shopify Redesign & Development",
        image: "/images/projects/lumbia/lumbia-cover.webp",
        industry: "Fashion & Accessories",
        summary:
          "A real-world Shopify redesign focused on premium product presentation, custom sections, responsive UX, and launch-ready refinement.",
      },
    ],

    "ui-ux-design": [
      {
        title: "Apartment Hotel Website",
        href: "/en/projects/apartment-hotel-website-and-admin-panel",
        serviceType: "UI/UX Design",
        image: "/images/projects/monihomes_story.webp",
        industry: "Hospitality",
        summary:
          "User-focused hospitality interface designed to improve clarity, trust, and booking flow.",
      },
    ],

    "seo-optimization": [],

    "website-maintenance": [],
    "restaurant-digital-solutions": [
      {
        title: "Mira Bistro Digital Restaurant System",
        href: "/en/projects/mira-bistro-digital-restaurant-system",
        serviceType: "Restaurant Digital Solutions",
        image: "/images/projects/mira-bistro.webp",
        industry: "Food & Beverage",
        summary:
          "Premium multilingual restaurant website with QR menu, reservation system and custom admin panel.",
      },
    ],
  },

  tr: {
    "web-development": [
      {
        title: "TA-Travel Website",
        href: "/tr/projeler/ta-travel-web-sitesi",
        serviceType: "Kurumsal Web Sitesi Geliştirme",
        image: "/images/projects/ta-travel_home.webp",
        industry: "Turizm",
        summary:
          "Yönetim paneli, çok dilli yapı ve ölçeklenebilir mimari ile geliştirilen modern turizm platformu.",
      },
      {
        title: "Apartment Hotel Website",
        href: "/tr/projeler/apart-otel-web-sitesi-ve-yonetici-paneli",
        serviceType: "Otel Web Sitesi Geliştirme",
        image: "/images/projects/monihomes_story.webp",
        industry: "Konaklama",
        summary:
          "Dönüşüm odaklı yapı ve pratik yönetim deneyimi sunan modern otel web sitesi.",
      },
      {
        title: "Fast Food Restaurant Website",
        href: "/tr/projeler/fast-food-restoran-web-sitesi",
        serviceType: "Restoran Web Sitesi Geliştirme",
        image: "/images/projects/quickbite.webp",
        industry: "Yeme İçme",
        summary:
          "Modern restoran markaları için tasarlanmış hızlı ve mobil odaklı web deneyimi.",
      },
    ],

    "ecommerce-development": [
      {
        title: "Fast Food Restoran Web Sitesi",
        href: "/tr/projeler/fast-food-restaurant-website",
        serviceType: "E-Ticaret / Online Sipariş Deneyimi",
        image: "/images/projects/quickbite.webp",
        industry: "Yeme & İçme",
        summary:
          "Modern restoran markaları için tasarlanmış, hızlı ve kullanıcı odaklı bir online sipariş deneyimi.",
      },
      {
        title: "LUMEA — Premium Shopify Cilt Bakım Mağazası",
        href: "/tr/projeler/lumea-premium-shopify-cilt-bakim-magazasi",
        serviceType: "Shopify Tasarım & Geliştirme",
        image: "/images/projects/lumea/lumea-cover.webp",
        industry: "Güzellik & Cilt Bakımı",
        summary:
          "Özel tasarım, güçlü ürün keşfi, mobil öncelikli UX ve dönüşüm odaklı alışveriş akışlarını bir araya getiren premium bir Shopify mağazası.",
      },
      {
        title: "LUMBIA — Shopify Moda Mağazası Yenileme",
        href: "/tr/projeler/lumbia-shopify-fashion-store",
        serviceType: "Shopify Yenileme & Geliştirme",
        image: "/images/projects/lumbia/lumbia-cover.webp",
        industry: "Moda & Aksesuar",
        summary:
          "Premium ürün sunumu, özel Shopify bölümleri, responsive UX ve yayına hazırlık optimizasyonlarına odaklanan gerçek bir Shopify mağaza yenileme projesi.",
      },
    ],

    "ui-ux-design": [
      {
        title: "Apartment Hotel Website",
        href: "/tr/projeler/apart-otel-web-sitesi-ve-yonetici-paneli",
        serviceType: "UI/UX Tasarımı",
        image: "/images/projects/monihomes_story.webp",
        industry: "Konaklama",
        summary:
          "Rezervasyon akışını sadeleştiren ve güven oluşturan kullanıcı odaklı arayüz tasarımı.",
      },
    ],

    "seo-optimization": [],

    "website-maintenance": [],
    "restaurant-digital-solutions": [
      {
        title: "Mira Bistro Digital Restaurant System",
        href: "/tr/projeler/mira-bistro-dijital-restoran-sistemi",
        serviceType: "Restoran Dijital Çözümleri",
        image: "/images/projects/mira-bistro.webp",
        industry: "Yeme İçme",
        summary:
          "QR menü, rezervasyon sistemi, yönetim paneli ve çok dilli premium restoran web sitesi.",
      },
    ],
  },

  ru: {
    "web-development": [
      {
        title: "TA-Travel Website",
        href: "/ru/proekty/ta-travel-vebsayt",
        serviceType: "Разработка корпоративного сайта",
        image: "/images/projects/ta-travel_home.webp",
        industry: "Туризм",
        summary:
          "Современная туристическая платформа с админ-панелью, мультиязычной структурой и масштабируемой архитектурой.",
      },
      {
        title: "Apartment Hotel Website",
        href: "/ru/proekty/veb-sayt-apart-otelya-i-administrativnaya-panel",
        serviceType: "Разработка сайта для отеля",
        image: "/images/projects/monihomes_story.webp",
        industry: "Гостиничный бизнес",
        summary:
          "Сайт для гостиничного бизнеса с упором на конверсию и удобную административную часть.",
      },
    ],

    "ecommerce-development": [
      {
        title: "Сайт ресторана быстрого питания",
        href: "/ru/proekty/sayt-fastfud-restorana",
        serviceType: "E-Commerce / Онлайн-заказы",
        image: "/images/projects/quickbite.webp",
        industry: "Рестораны и общественное питание",
        summary:
          "Удобный и быстрый интерфейс онлайн-заказов, разработанный для современных ресторанных брендов.",
      },
      {
        title: "LUMEA — Премиальный Shopify-магазин косметики",
        href: "/ru/proekty/lumea-premium-shopify-magazin-kosmetiki",
        serviceType: "Дизайн и разработка Shopify",
        image: "/images/projects/lumea/lumea-cover.webp",
        industry: "Красота и уход за кожей",
        summary:
          "Премиальный Shopify-магазин, объединяющий индивидуальный дизайн, удобный поиск товаров, mobile-first UX и продуманный путь к покупке.",
      },
      {
        title: "LUMBIA — Редизайн Shopify-магазина моды",
        href: "/ru/proekty/lumbia-shopify-fashion-store",
        serviceType: "Редизайн и разработка Shopify",
        image: "/images/projects/lumbia/lumbia-cover.webp",
        industry: "Мода и аксессуары",
        summary:
          "Редизайн реального Shopify-магазина с фокусом на премиальную презентацию товаров, кастомные секции, адаптивный UX и подготовку к запуску.",
      },
    ],

    "ui-ux-design": [
      {
        title: "Apartment Hotel Website",
        href: "/ru/proekty/veb-sayt-apart-otelya-i-administrativnaya-panel",
        serviceType: "UI/UX Design",
        image: "/images/projects/monihomes_story.webp",
        industry: "Гостиничный бизнес",
        summary:
          "Пользовательский интерфейс, спроектированный для ясности, доверия и лучшей конверсии.",
      },
    ],

    "seo-optimization": [],

    "website-maintenance": [],
    "restaurant-digital-solutions": [
      {
        title: "Цифровая ресторанная система Mira Bistro",
        href: "/ru/proekty/tsifrovaya-restorannaya-sistema-mira-bistro/",
        serviceType: "Цифровые решения для ресторанов",
        image: "/images/projects/mira-bistro.webp",
        industry: "Еда и напитки",
        summary:
          "Премиальный многоязычный сайт ресторана с QR-меню, системой бронирования и административной панелью.",
      },
    ],
  },
};

export function getCaseStudies(locale: Locale, slug: ServiceSlug): CaseStudy[] {
  return caseStudiesByLocaleAndService[locale]?.[slug] ?? [];
}
