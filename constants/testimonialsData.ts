export type TestimonialItem = {
  id: number;
  name: string;
  company: string;
  date: string; // YYYY-MM
  service: string;
  projectType: string;
  content: string;
  approved: boolean;
};
export type TestimonialsData = Record<"en" | "tr" | "ru", TestimonialItem[]>;

export const testimonialsData: TestimonialsData = {
  "en": [
    {
      "id": 1,
      "name": "",
      "company": "Yetiş Ajans",
      "date": "2026-09",
      "service": "Custom Software",
      "projectType": "Event Workforce Platform",
      "content": "",
      "approved": false
    },
    {
      "id": 2,
      "name": "",
      "company": "LUMBIA",
      "date": "2026-08",
      "service": "Shopify Development",
      "projectType": "E-commerce Store",
      "content": "",
      "approved": false
    },
    {
      "id": 3,
      "name": "",
      "company": "Erzenler",
      "date": "2026-06",
      "service": "Web Development",
      "projectType": "Corporate Website",
      "content": "",
      "approved": false
    },
    {
      "id": 4,
      "name": "",
      "company": "TA Travel",
      "date": "2025-09",
      "service": "Web Development",
      "projectType": "Travel Website",
      "content": "",
      "approved": false
    },
    {
      "id": 5,
      "name": "",
      "company": "Monihomes",
      "date": "2024-11",
      "service": "Web Development",
      "projectType": "Business Website",
      "content": "",
      "approved": false
    }
  ],
  "tr": [
    {
      "id": 1,
      "name": "",
      "company": "Yetiş Ajans",
      "date": "2026-09",
      "service": "Özel Yazılım",
      "projectType": "Etkinlik Personel Platformu",
      "content": "",
      "approved": false
    },
    {
      "id": 2,
      "name": "",
      "company": "LUMBIA",
      "date": "2026-08",
      "service": "Shopify Geliştirme",
      "projectType": "E-ticaret Mağazası",
      "content": "",
      "approved": false
    },
    {
      "id": 3,
      "name": "",
      "company": "Erzenler",
      "date": "2026-06",
      "service": "Web Geliştirme",
      "projectType": "Kurumsal Web Sitesi",
      "content": "",
      "approved": false
    },
    {
      "id": 4,
      "name": "",
      "company": "TA Travel",
      "date": "2025-09",
      "service": "Web Geliştirme",
      "projectType": "Turizm Web Sitesi",
      "content": "",
      "approved": false
    },
    {
      "id": 5,
      "name": "",
      "company": "Monihomes",
      "date": "2024-11",
      "service": "Web Geliştirme",
      "projectType": "İşletme Web Sitesi",
      "content": "",
      "approved": false
    }
  ],
  "ru": [
    {
      "id": 1,
      "name": "",
      "company": "Yetiş Ajans",
      "date": "2026-09",
      "service": "Заказная разработка",
      "projectType": "Платформа управления персоналом",
      "content": "",
      "approved": false
    },
    {
      "id": 2,
      "name": "",
      "company": "LUMBIA",
      "date": "2026-08",
      "service": "Разработка Shopify",
      "projectType": "Интернет-магазин",
      "content": "",
      "approved": false
    },
    {
      "id": 3,
      "name": "",
      "company": "Erzenler",
      "date": "2026-06",
      "service": "Веб-разработка",
      "projectType": "Корпоративный сайт",
      "content": "",
      "approved": false
    },
    {
      "id": 4,
      "name": "",
      "company": "TA Travel",
      "date": "2025-09",
      "service": "Веб-разработка",
      "projectType": "Туристический сайт",
      "content": "",
      "approved": false
    },
    {
      "id": 5,
      "name": "",
      "company": "Monihomes",
      "date": "2024-11",
      "service": "Веб-разработка",
      "projectType": "Сайт компании",
      "content": "",
      "approved": false
    }
  ]
};
