export interface ProjectTestimonial {
  content: string;
  author: string;
  company?: string;
}

export interface ProjectAdminPanel {
  title?: string;
  content: string;
}

export interface ProjectFaqItem {
  question: string;
  answer: string;
}

export interface ProjectSeo {
  title?: string;
  description?: string;
  keywords?: string[];
}

export interface ProjectCaseStudySection {
  title: string;
  content: string;
}

export interface Project {
  id: string;
  slug: string;

  // UI
  title: string;
  shortDescription?: string;

  // SEO
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];

  // Business / classification
  client: string;
  type: string;
  category: string;
  industry?: string;
  serviceType?: string;

  // Core content
  description: string;
  challenge?: string;
  solution?: string;
  process?: string;
  results?: string[];

  // Conversion / trust
  testimonial?: ProjectTestimonial;
  adminPanel?: ProjectAdminPanel;
  faq?: ProjectFaqItem[];

  // Media / links
  images: string[];
  coverImage?: string;
  liveUrl?: string;
  viewLiveSite?: string;

  // Tech
  technologies: string[];

  // Optional SEO enhancements
  noindex?: boolean;
  publishedAt?: string;
  updatedAt?: string;

  platformArchitecture?: ProjectCaseStudySection;
  personnelPortal?: ProjectCaseStudySection;
  customerPortal?: ProjectCaseStudySection;
  pwaExperience?: ProjectCaseStudySection;
  growthInfrastructure?: ProjectCaseStudySection;
}

export const portfolioData: Record<string, Project[]> = {
  en: [
    {
      id: "1001",
      slug: "apartment-hotel-website-and-admin-panel",

      title: "Hotel Website with Admin Panel & Booking System",
      shortDescription:
        "Custom hotel website with reservation-focused landing page, Google Calendar sync, and admin panel for availability & rate management. Built with React & Node.js.",

      seoTitle: "Apartment Hotel Website & Admin Panel | Bravix Creative",
      seoDescription:
        "Modern hotel website and admin panel developed for Monihomes. Professional solution with React, Node.js, and Google Calendar integration.",
      keywords: [
        "hotel website",
        "admin panel",
        "react node project",
        "bravix creative",
      ],

      client: "Monihomes",
      type: "web-design",
      category: "Web Design + Admin Panel",
      industry: "Hospitality",
      serviceType: "Hotel Website Development",

      description:
        "Modern single-page promotional website and custom admin panel for a hotel owner. The project provides a user-friendly interface for guests and allows the owner to manage room rates and availability easily.",
      challenge:
        "The client wanted a professional but simple site to promote their hotel. Additionally, a backend system was needed to track room availability via Google Calendar and collect reservation requests efficiently.",
      solution:
        "Designed a fast and stylish landing page with React. The admin panel was built with Node.js/Express, MongoDB, and JWT. Room availability is synchronized automatically with Google Calendar. Guests submit their information via a form, which is sent to the owner via email and WhatsApp. Google Analytics data is displayed in daily, weekly, and yearly charts.",
      process:
        "The project started with a simple hotel landing page structure focused on trust, room presentation, and direct reservation intent. After defining the content flow, a custom admin panel was created for availability control, pricing updates, and reservation management. Google Calendar synchronization and analytics dashboards were then integrated to simplify operations for the hotel owner.",
      results: [
        "60% reduction in management time",
        "All requests captured 100% via email and WhatsApp",
        "Mobile-friendly design significantly improved user experience",
      ],

      testimonial: {
        content:
          "Our new website and admin panel made hotel management much easier. I can control all information in one place and guest requests reach me instantly.",
        author: "U. Dinc, Owner",
        company: "Monihomes",
      },

      adminPanel: {
        title: "Admin Panel",
        content:
          "The custom admin panel allows the hotel owner to manage rates, monitor room availability, and review reservation requests from a single interface. Google Calendar synchronization helps keep availability accurate and reduces manual follow-up.",
      },

      faq: [
        {
          question: "What was the main goal of this hotel website project?",
          answer:
            "The main goal was to create a professional website that promotes the hotel while also giving the owner an easy way to manage room availability and guest requests.",
        },
        {
          question: "Was an admin panel included in the project?",
          answer:
            "Yes. A custom admin panel was developed to manage availability, rates, and reservation-related workflows.",
        },
        {
          question: "Which technologies were used in this project?",
          answer:
            "The project was built with React, Node.js, MongoDB, Tailwind CSS, and Google Calendar API integration.",
        },
      ],

      images: [
        "/images/projects/monihomes_story.webp",
        "/images/projects/moniomes-2_iphones.webp",
        "/images/projects/monihomes_post.webp",
      ],
      coverImage: "/images/projects/monihomes_story.webp",
      liveUrl: "https://www.monihomes.com.tr",
      viewLiveSite: "View Site",

      technologies: [
        "React",
        "Node",
        "MongoDB",
        "Tailwind CSS",
        "Google Calendar API",
      ],

      publishedAt: "2025-01-12",
      updatedAt: "2026-03-20",
    },

    {
      id: "1002",
      slug: "vineyard-investment-website",

      title: "Bilingual Investment Website for Vineyard Company",
      shortDescription:
        "Fast, bilingual corporate website built with React and i18next. Designed to attract local and international investors with a trustworthy brand image and clear content.",

      seoTitle: "Vineyard Investment Website | Bravix Creative",
      seoDescription:
        "Modern, fast, bilingual website for a vineyard investment company in Konya. Optimized solution with React and i18next.",
      keywords: [
        "vineyard investment website",
        "multilingual site",
        "react project",
        "bravix creative",
      ],

      client: "Bag Bahçe Yatırım",
      type: "web-design",
      category: "Multilingual Web Design",
      industry: "Investment / Real Estate",
      serviceType: "Multilingual Corporate Website Development",

      description:
        "Modern, fast, bilingual promotional website for a vineyard investment company in the Konya region. Presents services, investment guides, and blog content while reflecting a reliable and natural brand image.",
      challenge:
        "A fast, aesthetic, and multilingual website was needed to attract investors. The design aimed to match a natural and sustainable investment theme.",
      solution:
        "Designed a responsive and visually appealing landing page with React. Used a simple layout and natural tones. Multilingual content support (i18n) included. Sections: About, Investment Process, Blog, Contact.",
      process:
        "The site structure was planned around investor trust and clarity. Content sections were organized to explain the investment model, present the brand story, and guide visitors toward contact. Multilingual support was added early in the process so the website could serve both local and international audiences consistently.",
      results: [
        "Professional design increased brand trust",
        "Bilingual interface improved accessibility for foreign investors",
        "Optimized performance for both mobile and desktop users",
      ],

      testimonial: {
        content:
          "Our website is visually appealing and offers a satisfying user experience. Communicating with investors has become much easier.",
        author: "V. Karakuş",
        company: "Bag Bahçe Yatırım",
      },

      faq: [
        {
          question: "Why was a bilingual structure important for this website?",
          answer:
            "Because the company wanted to present investment opportunities clearly to both local and foreign investors.",
        },
        {
          question: "What kind of website was developed for this brand?",
          answer:
            "A multilingual corporate promotional website focused on trust, clarity, and investment communication.",
        },
        {
          question: "Which technologies supported the project?",
          answer:
            "The website was built with React, Node, CSS3, i18next, and Framer Motion.",
        },
      ],

      images: [
        "/images/projects/bagbahce_multi.webp",
        "/images/projects/bby-phone.webp",
        "/images/projects/bby-2-pages.webp",
      ],
      coverImage: "/images/projects/bagbahce_multi.webp",
      liveUrl: "https://konyalimemlak.web.app/",
      viewLiveSite: "View Live Site",

      technologies: ["React", "Node", "CSS3", "Framer Motion"],

      publishedAt: "2025-01-18",
      updatedAt: "2026-03-20",
    },

    {
      id: "1003",
      slug: "the-glass-hut-cabin-website",

      title: "Glamping Cabin Website with Booking & FAQ",
      shortDescription:
        "Immersive single-page React website for a glass cabin glamping experience. Features booking section, FAQ, full-screen visuals, and smooth animations via Framer Motion.",

      seoTitle: "The Glass Hut – Glamping Cabin Website | Bravix Creative",
      seoDescription:
        "Single-page promotional website for a glass cabin with nature-immersive glamping experience. Easy booking and information access.",
      keywords: [
        "glamping site",
        "cabin promotional site",
        "single-page website",
        "react project",
      ],

      client: "Personal Project",
      type: "web-development",
      category: "Web Development",
      industry: "Hospitality / Travel",
      serviceType: "Promotional Website Development",

      description:
        "Modern and visually appealing promotional website for a glass cabin offering a nature-immersive glamping experience. Single-page design includes cabin details, surrounding area info, booking form, and FAQ.",
      challenge:
        "The client wanted a nature-friendly, simple, yet visually rich website to promote the cabin and provide easy access to information.",
      solution:
        "Built a single-page app with React and deployed via Firebase Hosting. Sections include The Hut, The Area, Booking, About Us, and FAQ. Animations and full-screen images create a calm and serene atmosphere.",
      process:
        "The design process focused on atmosphere first: large visuals, soft transitions, and a content structure that supports browsing without friction. Information architecture was shaped around the key user questions such as accommodation details, nearby area, booking, and trust-building content.",
      results: [
        "Created a clean and appealing online presence reflecting the brand",
        "Mobile-friendly design and clear navigation improved UX",
        "Increased visitor time on site",
      ],

      testimonial: {
        content:
          "Our site is exactly as we imagined: clean, stylish, and nature-friendly. Guests can now access information easily and the booking process is clearer.",
        author: "Conceptual Feedback",
        company: "Internal Review",
      },

      faq: [
        {
          question: "What kind of experience does this website promote?",
          answer:
            "It promotes a peaceful, nature-immersive glamping and cabin stay experience.",
        },
        {
          question: "Was the website designed as a single-page experience?",
          answer:
            "Yes. The project was built as a single-page promotional site with clear sections for details, booking, and FAQs.",
        },
        {
          question: "Which technologies were used?",
          answer:
            "The project used React, React Router, Tailwind CSS, Framer Motion, and Firebase Hosting.",
        },
      ],

      images: [
        "/images/projects/glasshut_multi.webp",
        "/images/projects/glasshut_screens__.webp",
        "/images/projects/glasshutscreens_.webp",
      ],
      coverImage: "/images/projects/glasshut_multi.webp",
      liveUrl: "https://theglasshut.web.app/",
      viewLiveSite: "View Demo",

      technologies: [
        "React",
        "React Router",
        "Tailwind CSS",
        "Framer Motion",
        "Firebase Hosting",
      ],

      publishedAt: "2025-01-25",
      updatedAt: "2026-03-20",
    },

    {
      id: "1004",
      slug: "mindfulness-app-landing-page",

      title: "Mindfulness App Landing Page with Breathing Animation",
      shortDescription:
        "Calm, conversion-focused React landing page for ZenMind. Features interactive breathing animation, pricing, user reviews, and mobile-first design with Lottie & Framer Motion.",

      seoTitle: "Mindfulness App Landing Page | Bravix Creative",
      seoDescription:
        "Single-page ZenMind landing page with calming design, interactive breathing animation, and mobile-friendly experience.",
      keywords: [
        "mindfulness site",
        "ZenMind landing",
        "landing page",
        "react project",
      ],

      client: "Personal Project",
      type: "web-design",
      category: "Landing Page Design",
      industry: "Wellness / Mobile Apps",
      serviceType: "Landing Page Design",

      description:
        "Single-page, serene, responsive website to promote the ZenMind mobile app. Uses calming colors, typography, and interactions aligned with mindfulness theme for a user-friendly experience.",
      challenge:
        "Client requested a fast-loading, mobile-friendly website reflecting the app’s calming nature. Main challenge: digitally convey mindfulness via interactive animations like breathing.",
      solution:
        "Built a responsive landing page with React and Tailwind CSS. 'Breathe In / Out' animation created using custom motion components. Design includes app promo, user reviews, pricing, and CTA buttons. White space and smooth transitions provide a calm UX.",
      process:
        "The landing page was structured around emotional clarity and conversion. First, visual direction and interaction tone were defined to match the mindfulness theme. Then the page sections were arranged to guide users from emotional connection to app discovery, pricing review, and call-to-action.",
      results: [
        "Mobile conversion increased by 45%",
        "UI/UX design highly appreciated by early users",
        "Clear CTA improved app downloads",
      ],

      testimonial: {
        content:
          "The landing page feels exactly like our app: calm, simple, and inspiring. Matches our brand voice perfectly.",
        author: "Conceptual Feedback",
        company: "Internal Review",
      },

      faq: [
        {
          question: "What was the main objective of this landing page?",
          answer:
            "The goal was to promote the app with a calm visual language while improving mobile engagement and app download intent.",
        },
        {
          question: "How was the mindfulness theme reflected in the design?",
          answer:
            "Through soft colors, generous white space, smooth transitions, and custom breathing-related interaction design.",
        },
        {
          question: "Which tools and technologies were used?",
          answer:
            "The page was built with React, Tailwind CSS, Framer Motion, responsive design principles, and Lottie Animation.",
        },
      ],

      images: [
        "/images/projects/zenmind_multi.webp",
        "/images/projects/zenmind_instagram.webp",
        "/images/projects/zenmind_laptop.png",
      ],
      coverImage: "/images/projects/zenmind_multi.webp",
      liveUrl: "",
      viewLiveSite: "View Demo",

      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Web Design",
        "Lottie Animation",
      ],

      publishedAt: "2025-02-02",
      updatedAt: "2026-03-20",
    },

    {
      id: "1005",
      slug: "creative-flow-dashboard",

      title: "Creator Dashboard UI/UX Design — Figma & React",
      shortDescription:
        "Modern, responsive dashboard UI concept for content creators. Manages analytics, income, tasks, and content in a visually balanced, low-friction interface. Built in Figma & React.",

      seoTitle: "Creative Flow Dashboard UI | Bravix Creative",
      seoDescription:
        "Modern, responsive, aesthetic UI/UX dashboard for creators. Optimized for task, earnings, content, and analytics management.",
      keywords: [
        "ui/ux dashboard",
        "creative flow",
        "dashboard interface",
        "react project",
      ],

      client: "Personal Project",
      type: "ui-ux",
      category: "Dashboard UI/UX",
      industry: "Creator Economy / SaaS",
      serviceType: "Dashboard UI/UX Design",

      description:
        "Modern, responsive dashboard interface designed to streamline creators’ workflows. Focused on usability, clarity, and aesthetic balance for task, earnings, content, and analytics management.",
      challenge:
        "The goal was to build a visually appealing and functional dashboard for daily use. Main challenge: balance visual clarity and data density across mobile and desktop.",
      solution:
        "Used Figma for wireframes and high-fidelity prototypes. Designed intuitive user experience with income charts, recent activities, quick actions, and navigation. Color themes and spacing optimized focus and calmness for long-term use.",
      process:
        "The process began with understanding how creators interact with dense information every day. Wireframes prioritized quick scanning, modular cards, and clear hierarchy. After that, visual refinements focused on keeping the interface calm, expandable, and reusable across different dashboard scenarios.",
      results: [
        "Efficient workflow with minimal cognitive load",
        "Highly adaptable component system for expansion",
        "Positive feedback from creative professionals on aesthetics and usability",
      ],

      testimonial: {
        content:
          "This dashboard strikes a perfect balance between functionality and visual clarity. As a content creator, I would want to use it daily.",
        author: "Conceptual Feedback",
        company: "Internal Review",
      },

      faq: [
        {
          question: "Who is this dashboard concept designed for?",
          answer:
            "It is designed primarily for creators who need to manage analytics, tasks, income, and content from one interface.",
        },
        {
          question: "What was the biggest UI/UX challenge in this project?",
          answer:
            "The biggest challenge was presenting data-rich content clearly across both desktop and mobile layouts.",
        },
        {
          question: "Which tools were used in the design process?",
          answer:
            "The project used Figma, React, Tailwind CSS, responsive design methods, and data visualization principles.",
        },
      ],

      images: [
        "/images/projects/dasboard_destkop.webp",
        "/images/projects/dashboard_2.webp",
        "/images/projects/dashboard_1.webp",
      ],
      coverImage: "/images/projects/dasboard_destkop.webp",
      liveUrl: "https://creator-flow-dashboard.netlify.app/",
      viewLiveSite: "View Demo",

      technologies: [
        "Figma",
        "React",
        "Tailwind CSS",
        "Responsive Design",
        "Data Visualization",
      ],

      publishedAt: "2025-02-10",
      updatedAt: "2026-03-20",
    },

    {
      id: "1006",
      slug: "fast-food-restaurant-website",

      title: "Restaurant Website with Online Ordering & Real-Time Tracking",
      shortDescription:
        "Full-featured React restaurant website with cart, secure payment, real-time order tracking, and staff admin panel. Mobile-first design built for Quick Bite.",

      seoTitle: "Fast Food Restaurant Website | Bravix Creative",
      seoDescription:
        "Modern and interactive fast food website for Quick Bite. Optimized online ordering, payment, and real-time tracking.",
      keywords: [
        "fast food website",
        "online ordering",
        "restaurant panel",
        "react project",
      ],

      client: "Quick Bite",
      type: "web-application",
      category: "Web Design + E-commerce",
      industry: "Food & Beverage",
      serviceType: "Restaurant Website Development",

      description:
        "Quick Bite offers a complete online ordering experience for a fast food restaurant. Visitors can browse a modern responsive menu, add items to cart, make secure payments, and track orders in real-time.",
      challenge:
        "The goal was to replace traditional ordering with fully integrated online ordering, payment, and delivery tracking system to improve customer experience and internal efficiency.",
      solution:
        "Built an interactive food ordering platform with React. Key features include dynamic cart system, payment integration, and real-time order tracking dashboard.",
      process:
        "The product flow was designed around a familiar ordering journey: menu browsing, cart management, payment, and post-purchase tracking. After defining the customer flow, a lightweight admin side was added for order status updates and operational visibility. The interface was optimized for mobile-first use since many users place restaurant orders on mobile devices.",
      results: [
        "Secure online payment and real-time delivery tracking",
        "Improved order management efficiency via admin panel",
        "Mobile-first design enhanced customer satisfaction",
      ],

      testimonial: {
        content:
          "Our customers love the ease of online ordering and payment. The order tracking feature reduced phone inquiries and improved workflow.",
        author: "Restaurant Manager",
        company: "Quick Bite",
      },

      adminPanel: {
        title: "Admin Panel",
        content:
          "Lightweight admin panel enables staff to track incoming orders, update order status ('Preparing', 'On the Way', 'Delivered'), and securely access customer/payment info. Provides instant visibility into the order process and improves efficiency.",
      },

      faq: [
        {
          question: "What features were included in this restaurant website?",
          answer:
            "The platform includes menu browsing, cart management, secure payment flow, and real-time order tracking.",
        },
        {
          question: "Was there an admin area for restaurant staff?",
          answer:
            "Yes. A lightweight admin panel was included so staff could update order statuses and manage incoming orders efficiently.",
        },
        {
          question: "What was the main business goal of the project?",
          answer:
            "The main goal was to improve customer experience and internal efficiency by replacing manual ordering with a digital workflow.",
        },
      ],

      images: [
        "/images/projects/quickbite.webp",
        "/images/projects/QB_menu.webp",
        "/images/projects/menu-page.webp",
      ],
      coverImage: "/images/projects/quickbite.webp",
      liveUrl: "https://quick-bite-fastfood.netlify.app/",
      viewLiveSite: "View Demo",

      technologies: ["React", "Tailwind CSS", "JavaScript", "Payment API"],

      publishedAt: "2025-02-18",
      updatedAt: "2026-03-20",
    },
    {
      id: "1007",
      slug: "ta-travel-web-site",

      title: "Tourism Website with Admin Panel & Newsletter Integration",
      shortDescription:
        "Modern React tourism platform with destination pages, customer reviews, newsletter management, and Google Analytics tracking. Built for TA-Travel with Node.js & MongoDB.",

      seoTitle:
        "TA-Travel Website | Modern Tourism Platform & Admin  | Bravix Creative",
      seoDescription:
        "A modern website developed for TA-Travel with destination highlights, customer reviews, newsletter functionality, and admin panel optimization.",
      keywords: [
        "tourism website",
        "TA-Travel",
        "react project",
        "admin panel",
        "newsletter",
        "Google Analytics",
      ],

      client: "TA-Travel",
      type: "web-application",
      category: "Web Development + Admin Panel",
      industry: "Tourism",
      serviceType: "Corporate Website Development",

      description:
        "A modern and multifunctional promotional website developed for TA-Travel. The site features destination highlights, contact forms, customer testimonials, minimal costs, and legal policies. Users can easily access information, subscribe to newsletters, and leave reviews. The admin panel allows content management, review approval, and Google Analytics tracking.",

      challenge:
        "Creating a fast, user-friendly, and visually appealing website for TA-Travel customers, while simplifying admin panel management of reviews, newsletters, and analytics.",

      solution:
        "Developed a modern and responsive web application using React and Tailwind CSS. The admin panel allows review moderation, newsletter management, and Google Analytics tracking. Only approved reviews are published, and new subscribers are notified immediately.",

      process:
        "We planned the information architecture around tourism-focused landing sections, user reviews, destination browsing, and conversion-focused contact points. The admin side was structured to simplify publishing workflows and moderation.",

      results: [
        "Visitors can easily explore destinations and leave reviews",
        "Newsletter strengthens user and company engagement",
        "Admin panel simplifies content and review management",
        "Google Analytics integration allows performance and user behavior tracking",
      ],

      adminPanel: {
        title: "Admin Panel",
        content:
          "The admin panel enables moderating user reviews, managing newsletter subscriptions, and viewing Google Analytics data. Admins decide which reviews are published and manage all processes efficiently.",
      },

      testimonial: {
        content:
          "Thanks to our new website, visitors can easily access content and services. Reviews and newsletter management are very simple via the admin panel.",
        author: "TA-Travel Team",
        company: "TA-Travel",
      },

      images: [
        "/images/projects/ta-travel_home.webp",
        "/images/projects/ta-travel_about.webp",
        "/images/projects/ta-travel_destinations.webp",
      ],
      coverImage: "/images/projects/ta-travel_home.webp",

      liveUrl: "https://www.ta-travel.ru/",
      viewLiveSite: "View Live Site",

      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
        "Google Analytics",
        "Email API",
      ],
      faq: [
        {
          question: "What features does the TA-Travel website include?",
          answer:
            "The website includes destination highlights, contact forms, customer reviews, newsletter subscription, legal policy pages, and an admin panel for content and review management.",
        },
        {
          question: "How does the review moderation system work?",
          answer:
            "All user reviews go through an approval process in the admin panel. Only reviews approved by the admin are published on the site. New submissions are held until reviewed.",
        },
        {
          question: "Which technologies power the TA-Travel platform?",
          answer:
            "The project was built with React, Tailwind CSS, Node.js, MongoDB, Firebase Hosting, i18next, Google Analytics, and Email API.",
        },
      ],
    },
    {
      id: "1008",
      slug: "flora-adinda-landscape-design-website",

      title: "Landscape Architecture Website with Multi-Language SEO",

      shortDescription:
        "Luxury landscape architecture website developed for Flora Adında. Built with Next.js, multilingual SEO architecture, dynamic project portfolio management, localized routing, and premium visual storytelling.",

      seoTitle:
        "Flora Adında Landscape Architecture Website Case Study | Bravix Creative",

      seoDescription:
        "Premium landscape architecture website developed with Next.js, multilingual SEO infrastructure, dynamic project management, and high-end visual presentation. Case study by Bravix Creative.",

      keywords: [
        "landscape architecture website",
        "landscape design website",
        "nextjs corporate website",
        "multilingual website development",
        "seo optimized website",
        "premium web design",
        "corporate website case study",
        "bravix creative",
      ],

      client: "Flora Adında",

      type: "web-design",

      liveUrl: "https://floragroup.vercel.app/en",

      category: "Corporate Website",

      industry: "Landscape Architecture",

      serviceType: "Landscape Architecture Website Development",

      description:
        "Flora Adında is a premium landscape architecture studio specializing in private gardens, hotel landscapes, rooftop terraces, and commercial outdoor environments. The goal of this project was to create a digital experience that reflects the elegance and sophistication of the studio's design philosophy while presenting projects in a visually immersive and SEO-friendly format. The website was developed with a strong focus on multilingual accessibility, organic search visibility, and premium user experience across all devices.",

      challenge:
        "The client required a modern corporate website capable of showcasing high-end landscape architecture projects while serving visitors in multiple languages. Existing portfolio solutions lacked scalability, international SEO support, and a structured content architecture. Additionally, project pages needed to perform well in search engines while maintaining a luxury visual presentation that reflects the quality of the studio's work.",

      solution:
        "We designed and developed a fully custom website using Next.js and TypeScript. The platform includes a multilingual routing system, localized URLs, project-specific SEO metadata, dynamic project detail pages, responsive image galleries, and a scalable content structure. Each project page was optimized for search engines with dedicated metadata, structured content sections, and localized slugs for Turkish, English, and Russian audiences. The result is a fast, visually refined website capable of supporting both brand positioning and long-term organic growth.",

      process:
        "The project began with extensive content planning and information architecture. We first defined the user journey, page hierarchy, and multilingual content structure. After establishing the visual direction, we designed premium layouts inspired by luxury landscape brands and editorial-style presentation. Development focused on performance, accessibility, SEO, and localization. Dynamic project templates, image galleries, category filtering, metadata management, and responsive layouts were implemented. Finally, all pages were optimized for Core Web Vitals, multilingual indexing, and scalable content expansion.",

      results: [
        "Fully localized website architecture in Turkish, English, and Russian",
        "SEO-optimized project portfolio structure with localized URLs",
        "Scalable content management architecture for future growth",
        "Premium visual presentation aligned with luxury landscape brands",
        "Improved discoverability for landscape architecture services",
        "Responsive experience optimized for desktop, tablet, and mobile devices",
        "Fast-loading Next.js application with strong Lighthouse performance",
      ],

      testimonial: {
        content:
          "The final website perfectly reflects our design philosophy. The multilingual structure and premium presentation allow us to showcase our projects professionally to both local and international clients.",
        author: "Project Owner",
        company: "Flora Adında",
      },

      adminPanel: {
        title: "Content Architecture",
        content:
          "A scalable project architecture was developed to support future portfolio growth. Each project includes localized content, SEO metadata, galleries, project details, and structured information designed for both users and search engines.",
      },

      faq: [
        {
          question:
            "What was the primary objective of the Flora Adında website project?",
          answer:
            "The goal was to create a premium digital presence capable of presenting landscape architecture projects professionally while supporting multilingual SEO and long-term content scalability.",
        },
        {
          question: "Does the website support international visitors?",
          answer:
            "Yes. The platform was built with full localization support for Turkish, English, and Russian users, including translated URLs and SEO metadata.",
        },
        {
          question: "How is SEO handled across the website?",
          answer:
            "Every page and project entry includes dedicated metadata, localized slugs, optimized image structures, semantic content hierarchy, and search-engine-friendly architecture.",
        },
        {
          question: "What technologies were used during development?",
          answer:
            "The project was developed using Next.js, TypeScript, Tailwind CSS, next-intl, and deployed on Vercel with a focus on performance and scalability.",
        },
      ],
      viewLiveSite: "View Live Site",
      images: [
        "/images/projects/flora-home.webp",
        "/images/projects/flora-projects.webp",
        "/images/projects/flora-contact.webp",
      ],

      coverImage: "/images/projects/flora-home.webp",

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "SEO Architecture",
        "Responsive Design",
      ],

      publishedAt: "2026-06-01",

      updatedAt: "2026-06-05",
    },
    {
      id: "1009",
      slug: "mira-bistro-digital-restaurant-system",

      title: "Mira Bistro Digital Restaurant System",
      shortDescription:
        "Premium multilingual restaurant website with QR menu, reservation system, custom admin panel and Supabase-powered content management.",

      seoTitle: "Mira Bistro Digital Restaurant System | Bravix Creative",
      seoDescription:
        "A premium restaurant digital experience built with Next.js, Supabase, multilingual QR menu, reservation system, admin panel and responsive public website.",
      keywords: [
        "restaurant website",
        "qr menu system",
        "restaurant admin panel",
        "reservation system",
        "multilingual restaurant website",
        "bravix creative",
      ],

      client: "Mira Bistro",
      type: "web-design",
      category: "Restaurant Digital System",
      industry: "Food & Beverage",
      serviceType: "Restaurant Digital Solutions",

      description:
        "Mira Bistro is a premium restaurant digital experience system designed for modern food and beverage businesses. The project combines a public restaurant website, multilingual QR menu, reservation system, table-based QR infrastructure and a custom admin panel.",
      challenge:
        "The goal was to create more than a basic restaurant website. The system needed to support multilingual visitors, allow the business owner to manage menu content, generate QR codes for tables and collect reservation requests without depending on external tools.",
      solution:
        "A complete digital restaurant system was designed and developed with Next.js and Supabase. The public website includes About, Gallery, Contact, Menu and Reservation pages. The admin panel allows product, category, table and reservation management. QR codes can be generated and downloaded as branded PNG files for each table.",
      process:
        "The project started with a premium restaurant brand direction and mobile-first QR menu experience. After defining the public site structure, Supabase was integrated for products, categories, tables, reservations and image storage. The admin panel was then built to manage operational content, followed by responsive polish, SEO metadata, loading states and production deployment preparation.",
      results: [
        "Fully responsive premium restaurant website",
        "Multilingual QR menu experience in TR, EN and RU",
        "Custom admin panel for products, categories, tables and reservations",
        "Branded QR PNG download system for restaurant tables",
        "Reservation requests collected directly through the website",
      ],

      testimonial: {
        content:
          "The project turned a simple restaurant website idea into a complete digital experience system with QR menu, reservations and a professional admin panel.",
        author: "Bravix Creative Team",
        company: "Mira Bistro Demo",
      },

      adminPanel: {
        title: "Custom Admin Panel",
        content:
          "The admin panel enables restaurant owners to manage products, categories, table QR codes and reservation requests from a single interface. The system is mobile responsive and designed for practical daily use.",
      },

      faq: [
        {
          question: "Does the QR menu include ordering functionality?",
          answer:
            "No. The default QR menu focuses on menu viewing and table-based access. Online ordering can be added later as a separate module if needed.",
        },
        {
          question: "Can the restaurant update its own menu?",
          answer:
            "Yes. Products, categories, prices, images and table QR data can be managed through the custom admin panel.",
        },
        {
          question: "Is the system multilingual?",
          answer:
            "Yes. The public website and QR menu support Turkish, English and Russian content.",
        },
      ],

      images: [
        "/images/projects/mira-bistro.webp",
        "/images/projects/mira-bistro-admin.webp",
        "/images/projects/mira-bistro-qr.webp",
      ],
      coverImage: "/images/projects/mira-bistro.webp",
      liveUrl: "https://mira-bistro.vercel.app/en",
      viewLiveSite: "View Demo",

      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],

      publishedAt: "2026-05-25",
      updatedAt: "2026-05-25",
    },
    {
      id: "1010",
      slug: "erzenler-et-sofrasi-digital-restaurant-system",
      title: "Erzenler Et Sofrası — Digital Restaurant System",
      shortDescription:
        "A mobile-first restaurant platform with online ordering, QR menu, multilingual support, and admin management.",
      seoTitle:
        "Erzenler Et Sofrası Digital Restaurant System | Bravix Creative",
      seoDescription:
        "A modern restaurant website and digital ordering system designed for Erzenler Et Sofrası with online orders, QR menus, multilingual UX, and admin management.",
      keywords: [
        "restaurant website",
        "online ordering system",
        "QR menu",
        "restaurant admin panel",
        "mobile-first restaurant website",
        "Bravix Creative",
      ],
      client: "Erzenler Et Sofrası",
      type: "web-development",
      category: "Restaurant Website",
      industry: "Restaurant & Hospitality",
      serviceType: "Website Design & Development",
      description:
        "Erzenler Et Sofrası is a modern digital restaurant platform designed to bring the brand’s traditional dining experience into a faster, more accessible, and conversion-focused online environment.",
      challenge:
        "The restaurant needed more than a standard website. The goal was to create a system where customers could browse the menu easily, place orders online, access QR menus from the table, communicate via WhatsApp, and experience the brand in multiple languages.",
      solution:
        "We designed and developed a mobile-first restaurant experience with online ordering, QR menu access, multilingual support, payment method management, WhatsApp integration, and an admin panel for managing orders, products, categories, tables, and restaurant settings.",
      process:
        "The project was planned around real restaurant operations: customer discovery, mobile browsing, menu navigation, order flow, payment options, and admin usability. Every screen was designed to reduce friction and make the restaurant experience easier for both customers and staff.",
      results: [
        "Mobile-first restaurant website experience",
        "Online ordering system",
        "QR menu structure for tables",
        "Multilingual interface: Turkish, English, Russian and Arabic",
        "Admin panel for orders, products, categories and table QR management",
        "WhatsApp contact and reservation flow",
        "SEO-ready and performance-focused architecture",
      ],
      testimonial: {
        content:
          "The platform gave our restaurant a much more professional digital presence and made it easier for customers to reach our menu, order online, and contact us quickly.",
        author: "Erzenler Et Sofrası",
        company: "Restaurant Team",
      },
      adminPanel: {
        title: "Restaurant Management Panel",
        content:
          "The admin panel allows the restaurant team to manage incoming orders, products, categories, tables, QR menus, payment methods and core restaurant settings from a single interface.",
      },
      faq: [
        {
          question: "Does the website support online ordering?",
          answer:
            "Yes. Customers can browse the menu, add items to their order, and continue through a structured online ordering flow.",
        },
        {
          question: "Does the project include QR menu functionality?",
          answer:
            "Yes. The system includes table and QR menu management for faster in-restaurant access.",
        },
        {
          question: "Is the website multilingual?",
          answer:
            "Yes. The interface supports Turkish, English, Russian and Arabic language options.",
        },
      ],
      images: [
        "/images/projects/erzenler/erzenler-hero.webp",
        "/images/projects/erzenler/erzenler-menu.webp",
        "/images/projects/erzenler/erzenler-admin.webp",
        "/images/projects/erzenler/erzenler-payments.webp",
      ],
      coverImage: "/images/projects/erzenler/erzenler-cover.webp",
      liveUrl: "https://erzenleretsofrasi.com.tr",
      viewLiveSite: "View Live Site",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "SEO",
        "Admin Panel",
        "QR Menu",
      ],
      publishedAt: "2026-07-04",
      updatedAt: "2026-07-04",
    },
    {
      id: "1011",
      slug: "lumea-premium-shopify-skincare-store",

      title: "LUMEA — Premium Shopify Skincare Store",

      shortDescription:
        "A premium Shopify e-commerce experience for a Korean skincare brand, featuring custom storefront design, product discovery, dynamic content, and mobile-first shopping UX.",

      seoTitle: "LUMEA Premium Shopify Skincare Store | Bravix Creative",

      seoDescription:
        "A custom Shopify e-commerce project by Bravix Creative for LUMEA, featuring premium Korean skincare design, Liquid customization, dynamic collections, mobile-first UX, and conversion-focused shopping flows.",

      keywords: [
        "Shopify development",
        "Shopify store design",
        "custom Shopify theme",
        "Shopify Liquid development",
        "Korean skincare e-commerce",
        "beauty e-commerce website",
        "Shopify theme customization",
        "mobile-first Shopify store",
        "e-commerce UX design",
        "Bravix Creative",
      ],

      client: "LUMEA — Bravix Creative Demo Project",

      type: "ecommerce-development",

      category: "Shopify E-Commerce",

      industry: "Beauty & Skincare",

      serviceType: "Shopify Design & Development",

      description:
        "LUMEA is a premium Shopify e-commerce concept created for a Korean skincare brand. The project combines editorial visual direction, product-focused storytelling, custom Shopify development, and conversion-oriented shopping UX to demonstrate how a beauty brand can move beyond a standard storefront template.",

      challenge:
        "The goal was to create a Shopify store that did not feel like a generic theme. Korean skincare products require strong visual presentation, clear product discovery, trustworthy product information, and an effortless mobile shopping experience. The challenge was to balance a premium editorial aesthetic with practical e-commerce functionality and scalable Shopify content management.",

      solution:
        "We designed and developed a custom Shopify storefront with a refined visual system, responsive layouts, custom Liquid sections, dynamic content structures, product and collection experiences, and streamlined cart interactions. Shopify metaobjects were used to support reusable content such as skin concerns, while custom storefront components helped create a more distinctive and brand-focused shopping experience.",

      process:
        "The project started with brand direction and storefront architecture, followed by collection planning, product presentation, navigation, and mobile shopping flows. We then customized Shopify sections and components using Liquid, structured dynamic content for easier management, refined product cards and merchandising, and optimized the cart experience to reduce friction throughout the customer journey.",

      results: [
        "Premium Shopify storefront designed for a Korean skincare brand",
        "Custom Shopify theme sections developed with Liquid",
        "Dynamic content structure using Shopify Metaobjects",
        "Product and collection experience optimized for discovery",
        "Mobile-first responsive shopping experience",
        "Custom product cards and merchandising structure",
        "AJAX add-to-cart and cart drawer shopping flow",
        "Reusable storefront sections for easier content management",
        "SEO-ready product, collection and page structure",
        "Scalable foundation for expanding products, collections and brand content",
      ],

      faq: [
        {
          question: "Was LUMEA built with Shopify?",
          answer:
            "Yes. LUMEA was developed as a Shopify e-commerce project with custom storefront design, theme customization, Liquid development, dynamic content, and tailored shopping interactions.",
        },
        {
          question: "Is LUMEA based on a standard Shopify theme?",
          answer:
            "Shopify provides the commerce foundation, but the storefront was extensively customized with custom layouts, sections, product presentation, content structures, and brand-specific UX rather than being presented as a standard theme implementation.",
        },
        {
          question:
            "Does the project include custom Shopify Liquid development?",
          answer:
            "Yes. Custom Liquid sections and reusable storefront components were developed to create layouts and functionality tailored to the LUMEA brand experience.",
        },
        {
          question: "Does the store use Shopify Metaobjects?",
          answer:
            "Yes. Shopify Metaobjects were used to create structured and reusable dynamic content, including content related to skincare concerns and storefront merchandising.",
        },
        {
          question: "Is the storefront optimized for mobile shopping?",
          answer:
            "Yes. The project was designed with a mobile-first approach, including responsive layouts, product browsing, navigation, product cards, and cart interactions.",
        },
        {
          question: "Does the project include a custom cart experience?",
          answer:
            "Yes. The storefront includes an AJAX-based add-to-cart flow and cart drawer experience designed to keep customers within the shopping journey instead of redirecting them unnecessarily.",
        },
      ],

      images: [
        "/images/projects/lumea/lumea-hero.webp",
        "/images/projects/lumea/lumea-homepage.webp",
        "/images/projects/lumea/lumea-products.webp",
        "/images/projects/lumea/lumea-mobile.webp",
      ],

      coverImage: "/images/projects/lumea/lumea-cover.webp",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Shopify Metaobjects",
        "AJAX Cart",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-11",

      updatedAt: "2026-08-20",
    },
    {
      id: "1012",
      slug: "lumbia-shopify-fashion-store",

      title: "LUMBIA — Shopify Fashion Store Redesign",

      shortDescription:
        "A Shopify fashion store redesigned with a premium storefront, custom sections, improved product presentation, and responsive shopping experience.",

      seoTitle: "LUMBIA Shopify Fashion Store Redesign | Bravix Creative",

      seoDescription:
        "Shopify redesign and storefront optimization for LUMBIA, including custom Liquid sections, premium product pages, collection improvements, responsive UX, and launch-ready refinement.",

      keywords: [
        "Shopify development",
        "Shopify store redesign",
        "Shopify fashion store",
        "Shopify theme customization",
        "Shopify Liquid development",
        "fashion e-commerce website",
        "Shopify product page design",
        "Shopify collection design",
        "mobile Shopify store",
        "Bravix Creative",
      ],

      client: "LUMBIA",
      liveUrl: "https://lumbia.com.tr/",
      viewLiveSite: "View Live Site",

      type: "ecommerce-development",

      category: "Shopify E-Commerce",

      industry: "Fashion & Accessories",

      serviceType: "Shopify Redesign & Development",

      description:
        "LUMBIA is a fashion and accessories e-commerce store refined through a comprehensive Shopify redesign. The project focused on transforming the existing storefront into a more premium, consistent, and conversion-focused shopping experience across desktop and mobile.",

      challenge:
        "The existing Shopify store had the core commerce structure in place, but the storefront needed a stronger visual identity, better product presentation, improved responsive behavior, and a more consistent shopping journey. The goal was to elevate the store without unnecessarily rebuilding the entire Shopify foundation.",

      solution:
        "We redesigned and customized the existing Shopify storefront with a new visual direction, custom Liquid sections, an improved hero experience, refined product cards, upgraded collection layouts, and a more premium product detail experience. We also improved responsive behavior, standardized product imagery and pricing presentation, and refined supporting brand sections to create a more cohesive store experience.",

      process:
        "The project began with an audit of the existing Shopify store and theme structure. Instead of replacing the commerce foundation, we identified the areas with the greatest impact on visual quality and shopping UX. Custom sections were then developed for key storefront areas, followed by collection and product page improvements, responsive refinement, content integration, and final launch-readiness testing.",

      results: [
        "Complete visual refinement of the existing Shopify storefront",
        "Custom Shopify sections developed with Liquid",
        "Redesigned homepage and premium hero experience",
        "Improved product cards and collection presentation",
        "Premium product detail page experience",
        "Clearer pricing, discount and product information hierarchy",
        "Responsive optimization across mobile and desktop",
        "Improved product imagery and visual consistency",
        "Custom FAQ, brand content and supporting storefront sections",
        "Redesigned footer and newsletter experience",
        "About page integration",
        "Storefront QA and launch-ready optimization",
      ],

      faq: [
        {
          question: "Was LUMBIA built on Shopify?",
          answer:
            "Yes. LUMBIA operates on Shopify, and the project focused on redesigning and customizing the existing storefront while preserving the underlying commerce infrastructure.",
        },
        {
          question: "Was the existing Shopify theme customized?",
          answer:
            "Yes. The existing theme was used as a foundation while key storefront areas were redesigned and extended with custom Liquid sections and tailored layouts.",
        },
        {
          question: "Did the project include custom Shopify development?",
          answer:
            "Yes. Custom Shopify sections and Liquid-based components were developed for areas where the standard theme structure did not provide the required design flexibility.",
        },
        {
          question: "Were the product and collection pages redesigned?",
          answer:
            "Yes. Product cards, collection presentation, pricing hierarchy, product imagery, and the product detail experience were refined to create a cleaner and more premium shopping journey.",
        },
        {
          question: "Was the store optimized for mobile devices?",
          answer:
            "Yes. Mobile behavior was reviewed and refined across the homepage, collections, product pages, navigation, imagery, and other key storefront sections.",
        },
        {
          question: "Was LUMBIA prepared for launch?",
          answer:
            "Yes. The final stage included responsive checks, visual consistency review, storefront QA, and refinements required to prepare the store for customer use.",
        },
      ],

      images: [
        "/images/projects/lumbia/lumbia-hero.webp",
        "/images/projects/lumbia/lumbia-homepage.webp",
        "/images/projects/lumbia/lumbia-collection.webp",
        "/images/projects/lumbia/lumbia-product.webp",
        "/images/projects/lumbia/lumbia-mobile.webp",
      ],

      coverImage: "/images/projects/lumbia/lumbia-cover.webp",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Custom Sections",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-20",

      updatedAt: "2026-08-20",
    },
    {
      id: "1013",
      slug: "bravix-resource-vault",

      title: "Bravix Resource Vault — Full-Stack Resource Platform",

      shortDescription:
        "A full-stack resource discovery platform with authentication, saved resources, submissions, category filtering, and role-based admin management.",

      seoTitle: "Bravix Resource Vault Full-Stack Web App | Bravix Creative",

      seoDescription:
        "A full-stack resource discovery platform built with Next.js, TypeScript and Supabase, featuring authentication, bookmarks, resource submissions, category filtering, protected routes and admin moderation.",

      keywords: [
        "full-stack web application",
        "Next.js application",
        "Supabase development",
        "resource directory",
        "resource platform",
        "authentication system",
        "admin dashboard",
        "role based access control",
        "web application development",
        "Bravix Creative",
      ],

      client: "Bravix Creative",

      type: "web-development",

      category: "Web Application",

      industry: "Digital Products & Resources",

      serviceType: "Full-Stack Web Application Development",

      description:
        "Bravix Resource Vault is a full-stack digital resource discovery platform created to help users find, organize, save, and contribute high-quality tools and resources from a single interface. The platform combines a polished responsive experience with authentication, user-specific functionality, content submission workflows, and administrative moderation.",

      challenge:
        "The goal was to build more than a static resource directory. The platform needed to support searchable and categorized content, user authentication, personalized saved resources, protected actions, community submissions, and an approval workflow while keeping the interface fast, simple, and easy to navigate.",

      solution:
        "We designed and developed a responsive full-stack web application using Next.js, TypeScript, Tailwind CSS, and Supabase. The platform includes email and password authentication, protected routes, user-specific bookmarks, category filtering, resource submission, role-based admin access, and an admin dashboard for reviewing, approving, rejecting, and deleting submitted resources. Supabase Row Level Security policies were used to control data access and protect user-specific operations.",

      process:
        "The project was structured around three key experiences: resource discovery, authenticated user actions, and administrative moderation. We first defined the content and category structure, then developed the responsive interface and search experience. Supabase was integrated for authentication and database operations, followed by protected routes, saved resources, resource submission workflows, role-based authorization, RLS policies, and the final admin dashboard. The application was then configured and deployed on Vercel.",

      results: [
        "Responsive full-stack resource discovery platform",
        "Email and password authentication with Supabase",
        "Protected routes for authenticated user actions",
        "User-specific saved resources and bookmarks",
        "Search and category-based resource filtering",
        "Resource submission workflow for registered users",
        "Role-based admin access",
        "Admin dashboard for resource moderation",
        "Approve, reject and delete management actions",
        "Admin user management",
        "Supabase database and Row Level Security policies",
        "Production deployment on Vercel",
      ],

      adminPanel: {
        title: "Resource Moderation & Admin Dashboard",
        content:
          "The admin dashboard provides role-based access for reviewing user-submitted resources, approving or rejecting submissions, deleting resources, and managing administrative users. Supabase authentication and Row Level Security policies help ensure that administrative actions and user-specific data remain protected.",
      },

      faq: [
        {
          question: "Does Bravix Resource Vault include user authentication?",
          answer:
            "Yes. Users can create an account, sign in, sign out, and access protected functionality through Supabase authentication.",
        },
        {
          question: "Can users save resources?",
          answer:
            "Yes. Authenticated users can save resources to their own account and access their personalized saved-resource collection.",
        },
        {
          question: "Can users submit new resources?",
          answer:
            "Yes. Registered users can access a protected submission flow and contribute resources for administrative review.",
        },
        {
          question: "Does the platform include an admin dashboard?",
          answer:
            "Yes. Role-based administrators can review submitted resources and approve, reject, or delete them through a dedicated admin dashboard.",
        },
        {
          question: "How is user and admin data protected?",
          answer:
            "Authentication, authorization, database access, and user-specific operations are managed with Supabase, including Row Level Security policies and role-based access control.",
        },
        {
          question: "Is the application deployed and publicly accessible?",
          answer:
            "Yes. Bravix Resource Vault is deployed on Vercel and available as a live production web application.",
        },
      ],

      images: [
        "/images/projects/resource-vault/resource-vault-hero.webp",
        "/images/projects/resource-vault/resource-vault-homepage.webp",
        "/images/projects/resource-vault/resource-vault-resources.webp",
        "/images/projects/resource-vault/resource-vault-auth.webp",
      ],

      coverImage: "/images/projects/resource-vault/resource-vault-cover.webp",

      viewLiveSite: "View Live Site",

      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Row Level Security",
        "Admin Dashboard",
        "Vercel",
      ],

      publishedAt: "2026-09-11",

      updatedAt: "2026-09-11",
    },
    {
      id: "1014",
      slug: "yetis-ajans-event-workforce-platform",

      title: "Yetiş Ajans — Event Workforce & Operations Platform",

      shortDescription:
        "A full-stack event workforce platform combining staff, customer and administrator experiences with PWA capabilities, event operations, quotation workflows and digital growth infrastructure.",

      seoTitle:
        "Yetiş Ajans Event Workforce & Operations Platform | Bravix Creative",

      seoDescription:
        "A full-stack event workforce platform built with Next.js and Supabase, combining staff and customer portals, admin operations, event management, PWA, SEO and advertising conversion infrastructure.",

      keywords: [
        "event workforce platform",
        "workforce management system",
        "event management platform",
        "staff portal",
        "customer portal",
        "admin dashboard development",
        "PWA development",
        "Next.js web application",
        "Supabase application",
        "role based web application",
        "operations management platform",
        "custom web application",
        "Bravix Creative",
      ],

      client: "Yetiş Ajans",

      type: "web-development",

      category: "Custom Web Application",

      industry: "Events, Staffing & Operations",

      serviceType: "Full-Stack Web Application & Operations Platform",

      description:
        "Developed for Yetiş Ajans, this project goes far beyond a traditional corporate website. It is a full-stack operations platform connecting event staff, corporate customers and agency management within a single digital ecosystem. The public website, staff portal, customer portal and centralized administration platform operate as parts of the same system. From staff applications and event management to workforce creation, service requests and quotation workflows, the platform digitizes core agency operations while supporting growth through PWA capabilities, SEO, Google Ads and Meta advertising infrastructure.",

      challenge:
        "Yetiş Ajans needed more than a redesigned website. Its operations involved three distinct user groups: staff, customers and agency administrators. The platform needed to manage staff applications and profiles, connect suitable personnel with events, allow customers to build event teams and request quotations, and give administrators centralized control over the entire process. At the same time, the platform needed to become an effective digital acquisition channel for both new customers and new personnel.",

      solution:
        "Bravix Creative designed and developed a centralized, role-based platform using Next.js and Supabase. Staff members can create and manage their profiles, define professional attributes, discover events and apply for suitable opportunities. Customers can review available personnel, create event teams and submit quotation requests. Administrators can centrally manage personnel, customers, events, applications, teams, service requests and quotations. The operational platform is integrated with a responsive public website, PWA experience, notification workflows, SEO architecture and advertising conversion infrastructure.",

      process:
        "The project began by modelling real operational workflows and defining the responsibilities of each user role. Separate journeys and authorization levels were created for staff, customers and administrators. The data and security architecture was then implemented using Supabase Authentication, PostgreSQL, Storage and Row Level Security. After developing personnel applications, events, customer workforce creation, service requests and quotation workflows, the public website and service pages were integrated into the platform. The final phase introduced the PWA experience, notification flows, SEO infrastructure and conversion-focused foundations for Google Ads and Meta campaigns before production deployment.",

      platformArchitecture: {
        title: "One Platform, Three User Experiences",
        content:
          "The platform manages the different requirements of staff, customers and administrators through a shared application and data architecture. Each role accesses only the workflows and data relevant to its permissions, while administrators maintain centralized control over the complete operation.",
      },

      personnelPortal: {
        title: "Staff Portal",
        content:
          "Staff members can apply to join the platform, complete the approval process, manage their profiles and professional information, discover available events and apply for suitable opportunities. Application statuses can be followed directly through the platform.",
      },

      customerPortal: {
        title: "Customer Portal",
        content:
          "Corporate customers can define event requirements, review suitable personnel using profile and competency information, build their event workforce and submit quotation requests. Personnel, duration and service selections bring the operational quotation process into a structured digital workflow.",
      },

      adminPanel: {
        title: "Central Operations & Admin Platform",
        content:
          "The administration platform provides centralized management of staff applications, personnel profiles, customers, events, workforce assignments, service requests, quotations and notifications. Role-based access and Supabase security policies protect administrative operations, while a responsive admin experience allows operational workflows to continue across devices.",
      },

      pwaExperience: {
        title: "PWA & Mobile Experience",
        content:
          "The platform uses a Progressive Web App approach to provide an application-like experience on mobile devices. Users can add the platform to supported devices and access event discovery and operational workflows more efficiently.",
      },

      growthInfrastructure: {
        title: "SEO & Digital Growth Infrastructure",
        content:
          "The platform was designed not only for operations but also for customer and personnel acquisition. Service-focused landing pages, technical SEO, sitemap and robots infrastructure are combined with conversion-oriented foundations for Google Ads and Meta campaigns. High-value actions such as forms, phone calls and WhatsApp interactions are incorporated into the digital acquisition strategy.",
      },

      results: [
        "Three dedicated experiences for staff, customers and administrators",
        "Centralized full-stack operations management platform",
        "Staff application, profile and approval workflows",
        "Event discovery and staff application system",
        "Customer-side personnel selection and workforce creation",
        "Digital quotation and service request workflows",
        "Role-based administration platform",
        "Personnel, customer, event and workforce management",
        "Responsive mobile-first user experience",
        "Progressive Web App (PWA) support",
        "Notification and event tracking infrastructure",
        "Supabase Authentication and role-based access",
        "PostgreSQL database with Row Level Security",
        "Supabase Storage integration",
        "Quick request and guided WhatsApp workflows",
        "SEO-ready service and landing page architecture",
        "Google Ads conversion infrastructure",
        "Meta advertising infrastructure",
        "Production-ready platform supporting real business operations",
      ],

      faq: [
        {
          question: "Is Yetiş Ajans only a corporate website?",
          answer:
            "No. The public website is only one layer of the project. The complete solution combines a staff portal, customer portal, administration platform, event and workforce management, quotation workflows, PWA capabilities and digital growth infrastructure.",
        },
        {
          question: "Does the platform support multiple user roles?",
          answer:
            "Yes. Staff members, customers and administrators have separate authorization levels and dedicated user experiences.",
        },
        {
          question: "Can customers select personnel through the platform?",
          answer:
            "Yes. Customers can review suitable personnel, build teams according to their event requirements and submit quotation requests.",
        },
        {
          question: "Can staff apply for events?",
          answer:
            "Yes. Approved staff members can discover suitable events, apply directly and track their application status through the platform.",
        },
        {
          question: "Does the platform support PWA functionality?",
          answer:
            "Yes. The platform follows a Progressive Web App approach and provides an application-like experience on supported mobile devices.",
        },
        {
          question: "Is the project prepared for SEO and digital advertising?",
          answer:
            "Yes. In addition to its service-focused SEO architecture, the platform includes conversion-oriented foundations for Google Ads and Meta advertising campaigns.",
        },
      ],

      images: [
        "/images/projects/yetis-ajans/yetis-ajans-hero.webp",
        "/images/projects/yetis-ajans/yetis-ajans-platform.webp",
        "/images/projects/yetis-ajans/yetis-ajans-personnel.webp",
        "/images/projects/yetis-ajans/yetis-ajans-customer.webp",
      ],

      coverImage: "/images/projects/yetis-ajans/yetis-ajans-cover.webp",

      liveUrl: "https://www.yetisajans.com.tr/",
      viewLiveSite: "View Live Site",

      technologies: [
        "Next.js 16",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Supabase Storage",
        "Row Level Security",
        "PWA",
        "Google Ads",
        "Meta Ads",
        "Vercel",
      ],

      publishedAt: "2026-10-04",
      updatedAt: "2026-10-04",
    },

    {
      id: "1015",
      slug: "filodesk-fleet-finance-management",
      title: "FiloDesk — Fleet & Financial Management Platform",
      shortDescription:
        "An interactive business software demo connecting fleet operations, transportation management and financial analytics in a unified platform.",

      seoTitle:
        "FiloDesk — Fleet & Logistics Management Software | Bravix Creative",
      seoDescription:
        "Explore FiloDesk, an interactive logistics management software demo featuring fleet management, trip tracking, financial analytics, fuel expenses and operational reporting.",
      keywords: [
        "fleet management software",
        "logistics management software",
        "transportation management system",
        "financial management dashboard",
        "custom business software",
        "SaaS application development",
        "FiloDesk",
        "Bravix Creative",
      ],

      client: "Bravix Creative — Internal Product",
      type: "web-development",
      category: "Custom Business Software",
      industry: "Transportation & Logistics",
      serviceType: "SaaS & Business Software Development",

      description:
        "FiloDesk is an interactive business software demo designed and developed by Bravix Creative for small and medium-sized transportation and logistics companies. The platform brings financial management, fleet operations, trip planning, fuel tracking, maintenance and driver expenses together within a centralized digital workspace. Built around a fictional transportation company operating in Mersin, the demo demonstrates how fragmented operational and financial processes can be transformed into a unified management experience.",

      challenge:
        "Transportation companies frequently manage their vehicles, trips, customer accounts and operational expenses through disconnected spreadsheets and manual records. This fragmentation makes it difficult to understand actual operating costs, monitor outstanding payments and evaluate vehicle-level profitability.",

      solution:
        "Bravix Creative developed a responsive, modular management platform connecting operational records with financial insights. FiloDesk provides an integrated dashboard, configurable reporting periods, customer and supplier accounts, trip management, fleet records, fuel and maintenance tracking, driver expenses and financial reporting. The interactive demo allows businesses to explore these workflows using realistic sample data.",

      process:
        "The project was developed through operational workflow analysis, data modeling, modular application architecture, responsive interface design and interactive dashboard development. Financial and operational modules were designed to work together, with a repository-based architecture prepared for future backend integration.",

      adminPanel: {
        title: "Centralized Fleet & Financial Operations",
        content:
          "The management workspace combines financial KPIs, trip statistics, vehicle utilization, outstanding receivables, supplier debts and expense breakdowns. Dedicated modules allow users to manage transportation records, vehicle expenses, customer accounts, maintenance activities and driver payments from a single interface.",
      },

      results: [
        "Unified financial and operational management dashboard",
        "Interactive SaaS demo with realistic sample data",
        "Revenue, expense and net profit monitoring",
        "Customer and supplier account management",
        "Receivables and payables tracking",
        "Trip and transportation management",
        "Vehicle-level profitability analysis",
        "Fleet and vehicle management",
        "Fuel consumption and expense tracking",
        "Maintenance and repair management",
        "Driver salary, bonus and advance tracking",
        "Dynamic financial charts and reporting",
        "Excel export functionality",
        "Responsive desktop and mobile interfaces",
        "Local data persistence and demo reset functionality",
        "Modular architecture prepared for backend integration",
      ],

      faq: [
        {
          question: "Is FiloDesk a live commercial product?",
          answer:
            "FiloDesk is an interactive software demonstration developed by Bravix Creative to showcase custom logistics and business management capabilities.",
        },
        {
          question: "Can FiloDesk be customized for my company?",
          answer:
            "Yes. Its modular architecture can be adapted to company-specific workflows, reporting requirements, business rules and operational processes.",
        },
        {
          question: "Does FiloDesk support financial management?",
          answer:
            "Yes. The demo includes revenue, expenses, receivables, payables and operational profitability tracking. It is designed for internal management rather than statutory accounting.",
        },
        {
          question: "Can the platform be connected to a database?",
          answer:
            "The application architecture is prepared for future database and backend integration based on individual project requirements.",
        },
        {
          question: "Does FiloDesk work on mobile devices?",
          answer:
            "Yes. The responsive interface supports desktop, tablet and mobile devices.",
        },
        {
          question: "Can additional logistics modules be developed?",
          answer:
            "Yes. Additional integrations, workflows, permissions and reporting modules can be developed according to business requirements.",
        },
      ],

      coverImage: "/images/projects/filodesk/filodesk-cover.webp",

      images: [
        "/images/projects/filodesk/filodesk-dashboard.webp",
        "/images/projects/filodesk/filodesk-finance.webp",
        "/images/projects/filodesk/filodesk-reports.webp",
        "/images/projects/filodesk/filodesk-mobile.webp",
      ],

      liveUrl: "https://filodesk.vercel.app/",
      viewLiveSite: "Explore Interactive Demo",

      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Recharts",
        "Zustand",
        "React Hook Form",
        "Zod",
        "SheetJS",
        "LocalStorage",
        "Vercel",
      ],

      noindex: false,
      publishedAt: "2026-11-29",
      updatedAt: "2026-11-29",
    },
    {
      id: "1016",
      slug: "suul-premium-korean-beauty-shopify-store",

      title: "SUUL — Premium Korean Beauty E-Commerce",

      shortDescription:
        "A premium Shopify e-commerce experience for a Korean skincare and cosmetics brand, featuring custom storefront development, dynamic product architecture and advanced shopping functionality.",

      seoTitle: "SUUL — Premium Korean Beauty Shopify Store | Bravix Creative",

      seoDescription:
        "Discover SUUL, a premium Korean skincare Shopify store developed by Bravix Creative with custom Liquid sections, dynamic metafields, advanced product discovery and mobile-first shopping experiences.",

      keywords: [
        "Shopify development",
        "Korean beauty ecommerce",
        "Korean skincare Shopify store",
        "custom Shopify development",
        "Shopify Liquid development",
        "Shopify metafields",
        "cosmetics ecommerce website",
        "beauty ecommerce design",
        "Shopify theme customization",
        "Shopify product page development",
        "Shopify UX optimization",
        "mobile ecommerce experience",
        "SUUL",
        "Bravix Creative",
      ],

      client: "SUUL",

      type: "ecommerce-development",

      category: "Shopify E-Commerce",

      industry: "Beauty & Cosmetics",

      serviceType: "Advanced Shopify Development & E-Commerce Optimization",

      description:
        "SUUL is a premium e-commerce store specializing in carefully selected Korean skincare and beauty products. Bravix Creative transformed the existing Shopify storefront into a refined, feature-rich shopping experience that combines contemporary visual design with advanced e-commerce functionality. The project includes custom storefront sections, structured product information, dynamic metafields, brand-focused product discovery, personalized skincare routine recommendations and a responsive shopping journey across desktop and mobile devices. The completed store has been delivered to the client and is actively operating as a live commercial e-commerce platform.",

      challenge:
        "The project required more than a visual redesign. SUUL needed a cohesive digital identity capable of presenting a diverse Korean skincare catalog while simplifying product discovery and communicating detailed product information. The existing Shopify structure required improvements in navigation, collection organization, product presentation, mobile usability and shopping functionality. Another key challenge was creating custom commerce experiences within the capabilities and limitations of the existing Shopify plan.",

      solution:
        "Bravix Creative developed a comprehensive Shopify storefront experience using custom Liquid sections, responsive layouts and structured product metafields. The homepage was redesigned around a premium campaign-driven Bento layout, supported by featured brands, best-selling products and editorial product showcases. Product pages were enhanced with dynamic skincare information, ingredient details, skin type attributes, customer reviews and complementary product recommendations. A custom skincare routine builder, wishlist functionality, quick add-to-cart controls, sticky mobile purchase actions and a refined cart drawer were integrated into the shopping experience. Alternative bank transfer payment options with a dedicated discount were also incorporated into the cart flow.",

      process:
        "The project began with an audit of the existing Shopify theme, product catalog and shopping workflows. A new visual direction was established around SUUL's brand identity, followed by custom Liquid development, homepage restructuring, collection organization and product card refinement. Structured metafields were introduced to improve product information management and consistency across the catalog. Advanced shopping features were then integrated, followed by mobile optimization, payment flow refinement, storefront testing and final delivery to the client.",

      adminPanel: {
        title: "Structured Shopify Product & Content Management",
        content:
          "The Shopify administration environment provides centralized management of products, brands, collections, inventory, orders and promotional content. Custom metafields allow skincare-specific information, ingredients, skin types and supporting product details to be maintained consistently across the catalog. Reusable theme sections and configurable storefront components enable the client to manage campaigns, featured products and editorial content without requiring continuous code changes.",
      },

      results: [
        "Complete redesign and optimization of the existing Shopify storefront",
        "Premium brand-focused visual identity",
        "Custom Shopify Liquid sections and reusable components",
        "Campaign-driven Bento Grid homepage with promotional slider",
        "Advanced product cards with wishlist and quick add-to-cart controls",
        "Brand and product-focused navigation structure",
        "Organized product collections and filtering experience",
        "Structured product information using Shopify metafields",
        "Dynamic skincare information, ingredients and skin type attributes",
        "Enhanced product detail pages with expandable information sections",
        "Customer review and rating presentation",
        "Custom skincare routine builder with complementary product selection",
        "Product recommendation and cross-selling functionality",
        "Responsive mobile shopping experience",
        "Sticky mobile add-to-cart functionality",
        "Refined slide-out shopping cart",
        "Bank transfer payment option with dedicated 2% discount",
        "Promotional pricing and discount presentation",
        "Brand storytelling and social media integration sections",
        "Reusable and manageable storefront content architecture",
        "Storefront quality assurance and responsive refinement",
        "Successfully delivered and actively operating commercial store",
      ],

      faq: [
        {
          question: "Is SUUL a live commercial e-commerce project?",
          answer:
            "Yes. SUUL is a completed and delivered Shopify e-commerce project that is actively operating as a commercial Korean skincare and cosmetics store.",
        },
        {
          question: "Was SUUL developed using Shopify?",
          answer:
            "Yes. The project uses Shopify as its commerce infrastructure, enhanced through extensive theme customization, custom Liquid development and tailored storefront functionality.",
        },
        {
          question: "Did the project include custom Shopify development?",
          answer:
            "Yes. Custom Liquid sections, reusable components and shopping features were developed to extend the existing theme beyond its standard capabilities.",
        },
        {
          question: "How is detailed skincare product information managed?",
          answer:
            "Shopify metafields provide a structured approach to managing skincare information, including ingredients, skin types and other product-specific details.",
        },
        {
          question: "Does SUUL include a skincare routine builder?",
          answer:
            "Yes. The storefront includes a custom routine-building experience that allows customers to select complementary skincare products as part of a coordinated routine.",
        },
        {
          question: "Does the store support advanced product discovery?",
          answer:
            "Yes. Customers can discover products through organized collections, brand navigation, product search, filtering, recommendations and featured product sections.",
        },
        {
          question: "Was the store optimized for mobile shopping?",
          answer:
            "Yes. Mobile optimization was a core part of the project, including responsive product grids, navigation, product pages, sticky purchase controls and cart interactions.",
        },
        {
          question: "Does SUUL offer alternative payment options?",
          answer:
            "Yes. The shopping cart includes a dedicated bank transfer payment option with a 2% discount, designed around the capabilities of the existing Shopify plan.",
        },
        {
          question: "Can the client manage storefront content independently?",
          answer:
            "Yes. Shopify's administration environment, configurable theme sections and structured metafields allow the client to manage products, collections and storefront content independently.",
        },
      ],

      coverImage: "/images/projects/suul/suul-cover.webp",

      images: [
        "/images/projects/suul/suul-hero.webp",
        "/images/projects/suul/suul-collection.webp",
        "/images/projects/suul/suul-product.webp",
        "/images/projects/suul/suul-mobile.webp",
        "/images/projects/suul/suul-routine.webp",
        "/images/projects/suul/suul-cart.webp",
      ],

      liveUrl: "https://suul.com.tr/",
      viewLiveSite: "Explore Live Store",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Shopify Metafields",
        "Custom Sections",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      noindex: false,

      publishedAt: "2026-12-18",
      updatedAt: "2026-12-18",
    },
  ],
  tr: [
    {
      id: "1001",
      slug: "apart-otel-web-sitesi-ve-yonetici-paneli",

      title: "Rezervasyon Odaklı Otel Web Sitesi ve Yönetim Paneli",
      shortDescription:
        "Google Calendar entegrasyonu, fiyat ve müsaitlik yönetimi ile özel yönetim paneli içeren React tabanlı modern otel web sitesi. Monihomes için geliştirildi.",

      seoTitle: "Apart Otel Web Sitesi ve Yönetim Paneli | Bravix Creative",
      seoDescription:
        "Monihomes için geliştirilen modern otel web sitesi ve yönetim paneli. React, Node.js ve Google Calendar entegrasyonu ile profesyonel çözüm.",
      keywords: [
        "otel web sitesi",
        "yönetim paneli",
        "react node projesi",
        "bravix creative",
      ],

      client: "Monihomes",
      type: "web-design",
      category: "Web Tasarım + Yönetim Paneli",
      industry: "Konaklama",
      serviceType: "Otel Web Sitesi Geliştirme",

      description:
        "Bir otel sahibi için geliştirilen modern tek sayfalık tanıtım sitesi ve özel yönetim paneli. Proje, misafirler için kullanıcı dostu bir arayüz sunarken, işletme sahibinin oda fiyatlarını ve müsaitliği kolayca yönetmesini sağlar.",
      challenge:
        "Müşteri, otelini tanıtmak için profesyonel ama sade bir site istiyordu. Buna ek olarak, oda müsaitliğini Google Calendar üzerinden takip edecek ve rezervasyon taleplerini verimli şekilde toplayacak bir arka plan sistemine ihtiyaç vardı.",
      solution:
        "React ile hızlı ve şık bir açılış sayfası tasarlandı. Yönetim paneli Node.js/Express, MongoDB ve JWT ile geliştirildi. Oda müsaitliği Google Calendar ile otomatik olarak senkronize edilir. Misafirler bilgilerini form üzerinden gönderir; bu bilgiler işletme sahibine e-posta ve WhatsApp üzerinden iletilir. Google Analytics verileri günlük, haftalık ve yıllık grafikler halinde gösterilir.",
      process:
        "Proje, güven, oda sunumu ve doğrudan rezervasyon niyeti odaklı sade bir otel açılış sayfası yapısıyla başladı. İçerik akışı belirlendikten sonra, müsaitlik kontrolü, fiyat güncellemeleri ve rezervasyon yönetimi için özel bir yönetim paneli oluşturuldu. Sonrasında Google Calendar senkronizasyonu ve analiz panelleri entegre edilerek otel sahibinin operasyonları kolaylaştırıldı.",
      results: [
        "Yönetim süresinde %60 azalma",
        "Tüm talepler %100 oranında e-posta ve WhatsApp üzerinden toplandı",
        "Mobil uyumlu tasarım kullanıcı deneyimini belirgin şekilde iyileştirdi",
      ],

      testimonial: {
        content:
          "Yeni web sitemiz ve yönetim panelimiz otel yönetimini çok daha kolay hale getirdi. Tüm bilgileri tek bir yerden kontrol edebiliyorum ve misafir talepleri bana anında ulaşıyor.",
        author: "U. Dinç, İşletme Sahibi",
        company: "Monihomes",
      },

      adminPanel: {
        title: "Yönetim Paneli",
        content:
          "Özel yönetim paneli, otel sahibinin fiyatları yönetmesine, oda müsaitliğini takip etmesine ve rezervasyon taleplerini tek bir arayüzden incelemesine olanak tanır. Google Calendar senkronizasyonu, müsaitlik bilgilerinin doğru kalmasına yardımcı olur ve manuel takibi azaltır.",
      },

      faq: [
        {
          question: "Bu otel web sitesi projesinin temel amacı neydi?",
          answer:
            "Temel amaç, oteli tanıtan profesyonel bir web sitesi oluştururken aynı zamanda işletme sahibine oda müsaitliği ve misafir taleplerini kolayca yönetebileceği bir yapı sunmaktı.",
        },
        {
          question: "Projeye bir yönetim paneli dahil edildi mi?",
          answer:
            "Evet. Müsaitlik, fiyatlar ve rezervasyon süreçlerini yönetmek için özel bir yönetim paneli geliştirildi.",
        },
        {
          question: "Bu projede hangi teknolojiler kullanıldı?",
          answer:
            "Proje React, Node.js, MongoDB, Tailwind CSS ve Google Calendar API entegrasyonu ile geliştirildi.",
        },
      ],

      images: [
        "/images/projects/monihomes_story.webp",
        "/images/projects/moniomes-2_iphones.webp",
        "/images/projects/monihomes_post.webp",
      ],
      coverImage: "/images/projects/monihomes_story.webp",
      liveUrl: "https://www.monihomes.com.tr",
      viewLiveSite: "Siteyi Gör",

      technologies: [
        "React",
        "Node",
        "MongoDB",
        "Tailwind CSS",
        "Google Calendar API",
      ],

      publishedAt: "2025-01-12",
      updatedAt: "2026-03-20",
    },

    {
      id: "1002",
      slug: "bag-yatirim-web-sitesi",

      title: "Bağ Yatırım Şirketi İçin İki Dilli Kurumsal Web Sitesi",
      shortDescription:
        "React ve i18next ile geliştirilmiş hızlı, iki dilli yatırım web sitesi. Yerel ve yabancı yatırımcılara hitap eden güven odaklı tasarım ve net içerik yapısı.",

      seoTitle:
        "Bağ Yatırım Şirketi İçin İki Dilli Kurumsal Web Sitesi | Bravix Creative",
      seoDescription:
        "Konya’daki bir bağ yatırım şirketi için modern, hızlı ve iki dilli web sitesi. React ve i18next ile optimize edilmiş çözüm.",
      keywords: [
        "bağ yatırım web sitesi",
        "çok dilli site",
        "react projesi",
        "bravix creative",
      ],

      client: "Bağ Bahçe Yatırım",
      type: "web-design",
      category: "Çok Dilli Web Tasarım",
      industry: "Yatırım / Gayrimenkul",
      serviceType: "Çok Dilli Kurumsal Web Sitesi Geliştirme",

      description:
        "Konya bölgesindeki bir bağ yatırım şirketi için hazırlanan modern, hızlı ve iki dilli tanıtım web sitesi. Hizmetleri, yatırım rehberlerini ve blog içeriklerini sunarken güvenilir ve doğal bir marka imajı yansıtır.",
      challenge:
        "Yatırımcıları çekmek için hızlı, estetik ve çok dilli bir web sitesine ihtiyaç vardı. Tasarımın doğal ve sürdürülebilir yatırım temasına uyum sağlaması hedeflendi.",
      solution:
        "React ile duyarlı ve görsel açıdan güçlü bir açılış sayfası tasarlandı. Sade yerleşim ve doğal tonlar kullanıldı. Çok dilli içerik desteği (i18n) eklendi. Bölümler: Hakkımızda, Yatırım Süreci, Blog, İletişim.",
      process:
        "Site yapısı, yatırımcı güveni ve içerik netliği etrafında planlandı. İçerik bölümleri yatırım modelini açıklamak, marka hikayesini sunmak ve ziyaretçileri iletişime yönlendirmek için düzenlendi. Çok dilli destek, web sitesinin hem yerel hem uluslararası kitlelere tutarlı biçimde hizmet verebilmesi için sürecin erken aşamasında eklendi.",
      results: [
        "Profesyonel tasarım marka güvenini artırdı",
        "İki dilli arayüz yabancı yatırımcılar için erişilebilirliği artırdı",
        "Performans hem mobil hem masaüstü kullanıcılar için optimize edildi",
      ],

      testimonial: {
        content:
          "Web sitemiz görsel olarak etkileyici ve tatmin edici bir kullanıcı deneyimi sunuyor. Yatırımcılarla iletişim kurmak çok daha kolay hale geldi.",
        author: "V. Karakuş",
        company: "Bağ Bahçe Yatırım",
      },

      faq: [
        {
          question: "Bu web sitesi için neden iki dilli yapı önemliydi?",
          answer:
            "Çünkü şirket yatırım fırsatlarını hem yerel hem de yabancı yatırımcılara açık ve anlaşılır şekilde sunmak istiyordu.",
        },
        {
          question: "Bu marka için nasıl bir web sitesi geliştirildi?",
          answer:
            "Güven, netlik ve yatırım iletişimi odaklı çok dilli kurumsal bir tanıtım web sitesi geliştirildi.",
        },
        {
          question: "Projede hangi teknolojiler kullanıldı?",
          answer:
            "Web sitesi React, Node, CSS3, i18next ve Framer Motion ile geliştirildi.",
        },
      ],

      images: [
        "/images/projects/bagbahce_multi.webp",
        "/images/projects/bby-phone.webp",
        "/images/projects/bby-2-pages.webp",
      ],
      coverImage: "/images/projects/bagbahce_multi.webp",
      liveUrl: "https://konyalimemlak.web.app/",
      viewLiveSite: "Siteyi Gör",

      technologies: ["React", "Node", "CSS3", "Framer Motion"],

      publishedAt: "2025-01-18",
      updatedAt: "2026-03-20",
    },

    {
      id: "1003",
      slug: "the-glass-hut-kabin-tanitim-sitesi",

      title: "Glamping Kabin Web Sitesi — Rezervasyon & Tanıtım",
      shortDescription:
        "Cam kabin deneyimini sunan tek sayfalık React web sitesi. Rezervasyon formu, sık sorulan sorular, tam ekran görseller ve Framer Motion animasyonları ile doğa atmosferi.",

      seoTitle:
        "Glamping Kabin Web Sitesi — Rezervasyon & Tanıtım | Bravix Creative",
      seoDescription:
        "Doğayla iç içe glamping deneyimi sunan cam kabin için tek sayfalık tanıtım web sitesi. Kolay rezervasyon ve bilgi erişimi.",
      keywords: [
        "glamping sitesi",
        "kabin tanıtım sitesi",
        "tek sayfalık web sitesi",
        "react projesi",
      ],

      client: "Kişisel Proje",
      type: "web-development",
      category: "Web Geliştirme",
      industry: "Konaklama / Seyahat",
      serviceType: "Tanıtım Web Sitesi Geliştirme",

      description:
        "Doğayla iç içe glamping deneyimi sunan cam kabin için modern ve görsel açıdan etkileyici tanıtım web sitesi. Tek sayfalık tasarım; kabin detayları, çevre bilgileri, rezervasyon formu ve sık sorulan sorular bölümlerini içerir.",
      challenge:
        "Müşteri, kabini tanıtmak ve bilgilere kolay erişim sağlamak için doğa dostu, sade ama görsel açıdan zengin bir web sitesi istiyordu.",
      solution:
        "React ile tek sayfalık bir uygulama geliştirildi ve Firebase Hosting üzerinden yayınlandı. The Hut, The Area, Booking, About Us ve FAQ bölümleri eklendi. Animasyonlar ve tam ekran görseller, sakin ve huzurlu bir atmosfer oluşturdu.",
      process:
        "Tasarım süreci önce atmosfer üzerine kuruldu: büyük görseller, yumuşak geçişler ve akıcı gezinmeyi destekleyen bir içerik yapısı. Bilgi mimarisi; konaklama detayları, yakın çevre, rezervasyon ve güven oluşturan içerikler gibi kullanıcıların temel soruları etrafında şekillendirildi.",
      results: [
        "Markayı yansıtan temiz ve etkileyici bir dijital görünüm oluşturuldu",
        "Mobil uyumlu tasarım ve net gezinme kullanıcı deneyimini iyileştirdi",
        "Sitede geçirilen süre arttı",
      ],

      testimonial: {
        content:
          "Sitemiz tam hayal ettiğimiz gibi oldu: sade, şık ve doğa dostu. Misafirler artık bilgilere kolayca ulaşıyor ve rezervasyon süreci daha net.",
        author: "Konsept Geri Bildirimi",
        company: "İç Değerlendirme",
      },

      faq: [
        {
          question: "Bu web sitesi nasıl bir deneyimi tanıtıyor?",
          answer:
            "Doğayla iç içe, huzurlu bir glamping ve kabin konaklama deneyimini tanıtıyor.",
        },
        {
          question: "Web sitesi tek sayfalık bir deneyim olarak mı tasarlandı?",
          answer:
            "Evet. Proje, detaylar, rezervasyon ve sık sorulan sorular için net bölümler içeren tek sayfalık bir tanıtım sitesi olarak geliştirildi.",
        },
        {
          question: "Hangi teknolojiler kullanıldı?",
          answer:
            "Projede React, React Router, Tailwind CSS, Framer Motion ve Firebase Hosting kullanıldı.",
        },
      ],

      images: [
        "/images/projects/glasshut_multi.webp",
        "/images/projects/glasshut_screens__.webp",
        "/images/projects/glasshutscreens_.webp",
      ],
      coverImage: "/images/projects/glasshut_multi.webp",
      liveUrl: "https://theglasshut.web.app/",
      viewLiveSite: "Demo",

      technologies: [
        "React",
        "React Router",
        "Tailwind CSS",
        "Framer Motion",
        "Firebase Hosting",
      ],

      publishedAt: "2025-01-25",
      updatedAt: "2026-03-20",
    },

    {
      id: "1004",
      slug: "mindfulness-uygulama-tanitim-sitesi",

      title: "Mindfulness Uygulaması için Nefes Animasyonlu Açılış Sayfası",
      shortDescription:
        "ZenMind için sakin ve dönüşüm odaklı React açılış sayfası. İnteraktif nefes animasyonu, fiyatlandırma, kullanıcı yorumları ve mobil uyumlu tasarım.",

      seoTitle: "Mindfulness Uygulaması Açılış Sayfası  | Bravix Creative",
      seoDescription:
        "Sakin tasarım, etkileşimli nefes animasyonu ve mobil uyumlu deneyim sunan tek sayfalık ZenMind açılış sayfası.",
      keywords: [
        "mindfulness sitesi",
        "ZenMind açılış sayfası",
        "landing page",
        "react projesi",
      ],

      client: "Kişisel Proje",
      type: "web-design",
      category: "Açılış Sayfası Tasarımı",
      industry: "Sağlık / Mobil Uygulamalar",
      serviceType: "Açılış Sayfası Tasarımı",

      description:
        "ZenMind mobil uygulamasını tanıtmak için hazırlanmış tek sayfalık, sakin ve duyarlı web sitesi. Kullanıcı dostu deneyim için mindfulness temasıyla uyumlu sakin renkler, tipografi ve etkileşimler kullanır.",
      challenge:
        "Müşteri, uygulamanın sakin doğasını yansıtan hızlı açılan ve mobil uyumlu bir web sitesi talep etti. Ana zorluk, nefes gibi etkileşimli animasyonlarla mindfulness hissini dijital olarak aktarabilmekti.",
      solution:
        "React ve Tailwind CSS ile duyarlı bir açılış sayfası geliştirildi. 'Nefes Al / Ver' animasyonu özel motion bileşenleri ile oluşturuldu. Tasarım; uygulama tanıtımı, kullanıcı yorumları, fiyatlandırma ve CTA butonlarını içerir. Boşluk kullanımı ve yumuşak geçişler sakin bir kullanıcı deneyimi sağlar.",
      process:
        "Açılış sayfası, duygusal netlik ve dönüşüm etrafında yapılandırıldı. Önce mindfulness temasına uygun görsel yön ve etkileşim dili belirlendi. Ardından sayfa bölümleri, kullanıcıyı duygusal bağdan uygulamayı keşfetmeye, fiyatlandırmayı incelemeye ve harekete geçirici mesaja yönlendirecek şekilde sıralandı.",
      results: [
        "Mobil dönüşüm %45 arttı",
        "UI/UX tasarımı erken kullanıcılar tarafından büyük beğeni topladı",
        "Net CTA, uygulama indirmelerini artırdı",
      ],

      testimonial: {
        content:
          "Açılış sayfası tam uygulamamız gibi hissettiriyor: sakin, sade ve ilham verici. Marka sesimizle mükemmel şekilde örtüşüyor.",
        author: "Konsept Geri Bildirimi",
        company: "İç Değerlendirme",
      },

      faq: [
        {
          question: "Bu açılış sayfasının temel amacı neydi?",
          answer:
            "Amaç, sakin bir görsel dil ile uygulamayı tanıtmak ve aynı zamanda mobil etkileşimi ile indirme niyetini artırmaktı.",
        },
        {
          question: "Mindfulness teması tasarıma nasıl yansıtıldı?",
          answer:
            "Yumuşak renkler, geniş boşluklar, akıcı geçişler ve nefes temalı özel etkileşim tasarımı ile yansıtıldı.",
        },
        {
          question: "Hangi araçlar ve teknolojiler kullanıldı?",
          answer:
            "Sayfa React, Tailwind CSS, Framer Motion, responsive tasarım prensipleri ve Lottie Animation ile geliştirildi.",
        },
      ],

      images: [
        "/images/projects/zenmind_multi.webp",
        "/images/projects/zenmind_instagram.webp",
        "/images/projects/zenmind_laptop.png",
      ],
      coverImage: "/images/projects/zenmind_multi.webp",
      liveUrl: "",
      viewLiveSite: "Demo",

      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Web Design",
        "Lottie Animation",
      ],

      publishedAt: "2025-02-02",
      updatedAt: "2026-03-20",
    },

    {
      id: "1005",
      slug: "yaratici-akis-paneli-arayuzu",

      title: "İçerik Üreticileri için Dashboard UI/UX Tasarımı | Figma & React",
      shortDescription:
        "Analiz, gelir, görev ve içerik yönetimi için modern ve duyarlı dashboard arayüzü. Figma ve React ile geliştirilmiş, düşük bilişsel yük odaklı tasarım.",

      seoTitle:
        "İçerik Üreticileri için Dashboard UI/UX Tasarımı | Figma & React | Bravix Creative",
      seoDescription:
        "Üreticiler için modern, duyarlı ve estetik dashboard UI/UX. Görev, gelir, içerik ve analiz yönetimi için optimize edildi.",
      keywords: [
        "ui/ux dashboard",
        "creative flow",
        "dashboard arayüzü",
        "react projesi",
      ],

      client: "Kişisel Proje",
      type: "ui-ux",
      category: "Dashboard UI/UX",
      industry: "İçerik Üretici Ekonomisi / SaaS",
      serviceType: "Dashboard UI/UX Tasarımı",

      description:
        "Üreticilerin iş akışlarını kolaylaştırmak için tasarlanmış modern ve duyarlı dashboard arayüzü. Görev, kazanç, içerik ve analiz yönetiminde kullanılabilirlik, netlik ve estetik dengeye odaklanır.",
      challenge:
        "Hedef, günlük kullanım için görsel açıdan güçlü ve işlevsel bir dashboard oluşturmaktı. Ana zorluk, mobil ve masaüstünde görsel netlik ile veri yoğunluğu arasında denge kurmaktı.",
      solution:
        "Wireframe ve yüksek doğruluklu prototipler için Figma kullanıldı. Gelir grafikleri, son aktiviteler, hızlı işlemler ve gezinme ile sezgisel kullanıcı deneyimi tasarlandı. Renk temaları ve boşluk kullanımı, uzun süreli kullanım için odak ve sakinlik sağlayacak şekilde optimize edildi.",
      process:
        "Süreç, üreticilerin yoğun bilgiyle her gün nasıl etkileşime geçtiğini anlamakla başladı. Wireframe'ler hızlı tarama, modüler kartlar ve net bir hiyerarşi önceliğiyle oluşturuldu. Sonrasında görsel iyileştirmeler, arayüzü sakin, genişletilebilir ve farklı dashboard senaryolarında yeniden kullanılabilir tutmaya odaklandı.",
      results: [
        "Minimum bilişsel yük ile verimli iş akışı",
        "Genişlemeye uygun, yüksek uyarlanabilir bileşen sistemi",
        "Estetik ve kullanılabilirlik açısından yaratıcı profesyonellerden olumlu geri bildirim",
      ],

      testimonial: {
        content:
          "Bu dashboard, işlevsellik ile görsel netlik arasında mükemmel bir denge kuruyor. Bir içerik üreticisi olarak bunu her gün kullanmak isterdim.",
        author: "Konsept Geri Bildirimi",
        company: "İç Değerlendirme",
      },

      faq: [
        {
          question: "Bu dashboard konsepti kimler için tasarlandı?",
          answer:
            "Öncelikli olarak analiz, görev, gelir ve içeriklerini tek arayüzden yönetmek isteyen içerik üreticileri için tasarlandı.",
        },
        {
          question: "Bu projedeki en büyük UI/UX zorluğu neydi?",
          answer:
            "En büyük zorluk, veri yoğun içerikleri hem masaüstü hem mobil düzenlerde net şekilde sunmaktı.",
        },
        {
          question: "Tasarım sürecinde hangi araçlar kullanıldı?",
          answer:
            "Projede Figma, React, Tailwind CSS, responsive tasarım yöntemleri ve veri görselleştirme prensipleri kullanıldı.",
        },
      ],

      images: [
        "/images/projects/dasboard_destkop.webp",
        "/images/projects/dashboard_2.webp",
        "/images/projects/dashboard_1.webp",
      ],
      coverImage: "/images/projects/dasboard_destkop.webp",
      liveUrl: "https://creator-flow-dashboard.netlify.app/",
      viewLiveSite: "Demo",

      technologies: [
        "Figma",
        "React",
        "Tailwind CSS",
        "Responsive Design",
        "Data Visualization",
      ],

      publishedAt: "2025-02-10",
      updatedAt: "2026-03-20",
    },

    {
      id: "1006",
      slug: "fast-food-restoran-web-sitesi",

      title: "Online Sipariş & Gerçek Zamanlı Takipli Restoran Web Sitesi",
      shortDescription:
        "Sepet, güvenli ödeme, gerçek zamanlı sipariş takibi ve yönetim paneli içeren React tabanlı fast food web sitesi. Mobil öncelikli tasarım.",

      seoTitle:
        "Online Sipariş & Gerçek Zamanlı Takipli Restoran Web Sitesi | Bravix Creative",
      seoDescription:
        "Quick Bite için modern ve etkileşimli fast food web sitesi. Online sipariş, ödeme ve gerçek zamanlı takip için optimize edildi.",
      keywords: [
        "fast food web sitesi",
        "online sipariş",
        "restoran paneli",
        "react projesi",
      ],

      client: "Quick Bite",
      type: "web-application",
      category: "Web Tasarım + E-ticaret",
      industry: "Yeme & İçme",
      serviceType: "Restoran Web Sitesi Geliştirme",

      description:
        "Quick Bite, bir fast food restoranı için eksiksiz bir online sipariş deneyimi sunar. Ziyaretçiler modern ve duyarlı menüyü inceleyebilir, ürünleri sepete ekleyebilir, güvenli ödeme yapabilir ve siparişlerini gerçek zamanlı takip edebilir.",
      challenge:
        "Amaç, müşteri deneyimini ve iç operasyon verimliliğini artırmak için geleneksel sipariş sürecini tamamen entegre bir online sipariş, ödeme ve teslimat takip sistemiyle değiştirmekti.",
      solution:
        "React ile etkileşimli bir yemek sipariş platformu geliştirildi. Temel özellikler arasında dinamik sepet sistemi, ödeme entegrasyonu ve gerçek zamanlı sipariş takip paneli bulunur.",
      process:
        "Ürün akışı, alışıldık bir sipariş yolculuğu etrafında tasarlandı: menü inceleme, sepet yönetimi, ödeme ve sipariş sonrası takip. Müşteri akışı tanımlandıktan sonra, sipariş durum güncellemeleri ve operasyon görünürlüğü için hafif bir yönetim tarafı eklendi. Arayüz, kullanıcıların restoran siparişlerini çoğunlukla mobil üzerinden vermesi nedeniyle mobil öncelikli olarak optimize edildi.",
      results: [
        "Güvenli online ödeme ve gerçek zamanlı teslimat takibi",
        "Yönetim paneli sayesinde sipariş yönetiminde verimlilik artışı",
        "Mobil öncelikli tasarım müşteri memnuniyetini artırdı",
      ],

      testimonial: {
        content:
          "Müşterilerimiz online sipariş ve ödeme kolaylığını çok seviyor. Sipariş takip özelliği telefon aramalarını azalttı ve iş akışını iyileştirdi.",
        author: "Restoran Müdürü",
        company: "Quick Bite",
      },

      adminPanel: {
        title: "Yönetim Paneli",
        content:
          "Hafif yönetim paneli, çalışanların gelen siparişleri takip etmesine, sipariş durumlarını ('Hazırlanıyor', 'Yolda', 'Teslim Edildi') güncellemesine ve müşteri/ödeme bilgilerine güvenli şekilde erişmesine olanak tanır. Süreç üzerinde anlık görünürlük sağlar ve verimliliği artırır.",
      },

      faq: [
        {
          question: "Bu restoran web sitesine hangi özellikler dahil edildi?",
          answer:
            "Platform; menü inceleme, sepet yönetimi, güvenli ödeme akışı ve gerçek zamanlı sipariş takibini içerir.",
        },
        {
          question: "Restoran personeli için bir yönetim alanı var mıydı?",
          answer:
            "Evet. Personelin sipariş durumlarını güncelleyebilmesi ve gelen siparişleri verimli şekilde yönetebilmesi için hafif bir yönetim paneli eklendi.",
        },
        {
          question: "Projenin temel iş hedefi neydi?",
          answer:
            "Temel hedef, manuel sipariş sürecini dijital iş akışıyla değiştirerek müşteri deneyimini ve iç operasyon verimliliğini artırmaktı.",
        },
      ],

      images: [
        "/images/projects/quickbite.webp",
        "/images/projects/QB_menu.webp",
        "/images/projects/menu-page.webp",
      ],
      coverImage: "/images/projects/quickbite.webp",
      liveUrl: "https://quick-bite-fastfood.netlify.app/",
      viewLiveSite: "Demo",

      technologies: ["React", "Tailwind CSS", "JavaScript", "Payment API"],

      publishedAt: "2025-02-18",
      updatedAt: "2026-03-20",
    },

    {
      id: "1007",
      slug: "ta-travel-web-sitesi",

      title: "Yönetim Paneli & Bülten Entegrasyonlu Turizm Web Sitesi",
      shortDescription:
        "Destinasyon sayfaları, müşteri yorumları, bülten yönetimi ve Google Analytics takibi sunan modern React turizm platformu. Node.js & MongoDB ile geliştirildi..",

      seoTitle:
        "Yönetim Paneli & Bülten Entegrasyonlu Turizm Web Sitesi | Bravix Creative",
      seoDescription:
        "TA-Travel için geliştirilen; destinasyon öne çıkanları, müşteri yorumları, bülten işlevi ve yönetim paneli optimizasyonu sunan modern web sitesi.",
      keywords: [
        "turizm web sitesi",
        "TA-Travel",
        "react projesi",
        "yönetim paneli",
        "bülten",
        "Google Analytics",
      ],

      client: "TA-Travel",
      type: "web-application",
      category: "Web Geliştirme + Yönetim Paneli",
      industry: "Turizm",
      serviceType: "Kurumsal Web Sitesi Geliştirme",

      description:
        "TA-Travel için geliştirilen modern ve çok işlevli tanıtım web sitesi. Site; destinasyon öne çıkanları, iletişim formları, müşteri yorumları, düşük maliyet vurgusu ve yasal politika sayfaları içerir. Kullanıcılar bilgilere kolayca erişebilir, bültene abone olabilir ve yorum bırakabilir. Yönetim paneli ise içerik yönetimi, yorum onayı ve Google Analytics takibi sağlar.",
      challenge:
        "TA-Travel müşterileri için hızlı, kullanıcı dostu ve görsel açıdan güçlü bir web sitesi oluştururken; yorumlar, bültenler ve analizlerin yönetimini panel tarafında kolaylaştırmak.",
      solution:
        "React ve Tailwind CSS ile modern ve duyarlı bir web uygulaması geliştirildi. Yönetim paneli; yorum moderasyonu, bülten yönetimi ve Google Analytics takibi sunar. Yalnızca onaylanan yorumlar yayınlanır ve yeni aboneler anında yönetime bildirilir.",
      process:
        "Bilgi mimarisi; turizm odaklı açılış bölümleri, kullanıcı yorumları, destinasyon keşfi ve dönüşüm odaklı iletişim noktaları etrafında planlandı. Yönetim tarafı ise yayın akışını ve moderasyon süreçlerini kolaylaştıracak şekilde yapılandırıldı.",
      results: [
        "Ziyaretçiler destinasyonları kolayca inceleyip yorum bırakabiliyor",
        "Bülten özelliği kullanıcı ile marka etkileşimini güçlendirdi",
        "Yönetim paneli içerik ve yorum yönetimini kolaylaştırdı",
        "Google Analytics entegrasyonu performans ve kullanıcı davranışlarını takip etmeyi sağladı",
      ],

      adminPanel: {
        title: "Yönetim Paneli",
        content:
          "Yönetim paneli, kullanıcı yorumlarını moderasyon etmeyi, bülten aboneliklerini yönetmeyi ve Google Analytics verilerini görüntülemeyi sağlar. Yöneticiler hangi yorumların yayınlanacağına karar verir ve tüm süreçleri verimli şekilde yönetir.",
      },

      testimonial: {
        content:
          "Yeni web sitemiz sayesinde ziyaretçiler içeriklere ve hizmetlere kolayca ulaşabiliyor. Yorum ve bülten yönetimi yönetim paneli üzerinden çok kolay hale geldi.",
        author: "TA-Travel Ekibi",
        company: "TA-Travel",
      },

      images: [
        "/images/projects/ta-travel_home.webp",
        "/images/projects/ta-travel_about.webp",
        "/images/projects/ta-travel_destinations.webp",
      ],
      coverImage: "/images/projects/ta-travel_home.webp",

      liveUrl: "https://www.ta-travel.ru/",
      viewLiveSite: "Canlı Site",

      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
        "Google Analytics",
        "Email API",
      ],
      faq: [
        {
          question: "TA-Travel web sitesinde hangi özellikler yer aldı?",
          answer:
            "Web sitesinde destinasyon öne çıkanları, iletişim formları, müşteri yorumları, bülten aboneliği, yasal politika sayfaları ve içerik ile yorum yönetimi için bir yönetim paneli yer aldı.",
        },
        {
          question: "Yorum moderasyon sistemi nasıl çalışıyor?",
          answer:
            "Tüm kullanıcı yorumları yönetim panelinde onay sürecinden geçer. Yalnızca yönetici tarafından onaylanan yorumlar sitede yayınlanır. Yeni yorumlar incelenene kadar bekletilir.",
        },
        {
          question: "TA-Travel platformunda hangi teknolojiler kullanıldı?",
          answer:
            "Proje React, Tailwind CSS, Node.js, MongoDB, Firebase Hosting, i18next, Google Analytics ve Email API ile geliştirildi.",
        },
      ],
    },
    {
      id: "1008",
      slug: "flora-adinda-peyzaj-web-sitesi",

      title: "Çok Dilli SEO Altyapısına Sahip Peyzaj Mimarlığı Web Sitesi",

      shortDescription:
        "Flora Adında için geliştirilen premium peyzaj mimarlığı web sitesi. Next.js ile geliştirilen proje; çok dilli SEO altyapısı, dinamik proje portföy yönetimi, lokalize URL yapısı ve güçlü görsel hikâye anlatımı sunmaktadır.",

      seoTitle:
        "Flora Adında Peyzaj Mimarlığı Web Sitesi Vaka Çalışması | Bravix Creative",

      seoDescription:
        "Next.js ile geliştirilen premium peyzaj mimarlığı web sitesi. Çok dilli SEO altyapısı, dinamik proje yönetimi ve üst düzey görsel deneyim sunan kurumsal web sitesi vaka çalışması.",

      keywords: [
        "peyzaj mimarlığı web sitesi",
        "peyzaj tasarım web sitesi",
        "nextjs kurumsal web sitesi",
        "çok dilli web sitesi geliştirme",
        "seo uyumlu web sitesi",
        "premium web tasarım",
        "kurumsal web sitesi vaka çalışması",
        "bravix creative",
      ],

      client: "Flora Adında",

      type: "web-design",

      liveUrl: "https://floragroup.vercel.app/tr",
      viewLiveSite: "Canlı Site",
      category: "Kurumsal Web Sitesi",

      industry: "Peyzaj Mimarlığı",

      serviceType: "Peyzaj Mimarlığı Web Sitesi Geliştirme",

      description:
        "Flora Adında; özel bahçeler, otel peyzajları, çatı terasları ve ticari açık alan projelerinde uzmanlaşmış premium bir peyzaj mimarlığı stüdyosudur. Bu projenin amacı, markanın tasarım anlayışındaki zarafet ve estetik yaklaşımı dijital ortama taşırken projelerini etkileyici, SEO uyumlu ve görsel açıdan güçlü bir şekilde sunmaktı. Web sitesi; çok dilli erişilebilirlik, organik görünürlük ve tüm cihazlarda kusursuz kullanıcı deneyimi odağında geliştirildi.",

      challenge:
        "Müşteri, yüksek kaliteli peyzaj projelerini etkileyici biçimde sergileyebilecek ve farklı dillerde hizmet verebilecek modern bir kurumsal web sitesine ihtiyaç duyuyordu. Mevcut portföy çözümleri uluslararası SEO desteği, ölçeklenebilir içerik yönetimi ve düzenli bilgi mimarisi açısından yetersiz kalıyordu. Ayrıca proje sayfalarının arama motorlarında güçlü performans göstermesi gerekirken markanın premium kimliğini de koruması gerekiyordu.",

      solution:
        "Projeyi Next.js ve TypeScript kullanarak tamamen özel olarak tasarlayıp geliştirdik. Platform; çok dilli yönlendirme sistemi, lokalize URL yapıları, proje bazlı SEO metaverileri, dinamik proje detay sayfaları, responsive galeri yapıları ve ölçeklenebilir içerik mimarisi içeriyor. Her proje sayfası Türkçe, İngilizce ve Rusça kullanıcılar için optimize edilmiş SEO yapıları, lokalize slug'lar ve yapılandırılmış içerik bölümleriyle desteklendi. Sonuç olarak marka konumlandırmasını güçlendiren ve uzun vadeli organik büyümeyi destekleyen hızlı ve premium bir dijital deneyim ortaya çıktı.",

      process:
        "Proje; içerik planlaması ve bilgi mimarisi çalışmalarıyla başladı. İlk aşamada kullanıcı yolculuğu, sayfa hiyerarşisi ve çok dilli içerik yapısı oluşturuldu. Ardından lüks peyzaj markalarından ilham alınarak premium tasarım dili ve editoryal sunum yaklaşımı geliştirildi. Yazılım geliştirme sürecinde performans, erişilebilirlik, SEO ve lokalizasyon önceliklendirildi. Dinamik proje şablonları, galeri sistemleri, kategori filtreleme, metadata yönetimi ve responsive tasarım bileşenleri hayata geçirildi. Son aşamada ise tüm sayfalar Core Web Vitals, çok dilli indeksleme ve gelecekteki içerik genişlemelerine uygun olacak şekilde optimize edildi.",

      results: [
        "Türkçe, İngilizce ve Rusça dillerini destekleyen tam lokalize web sitesi altyapısı",
        "Lokalize URL yapılarıyla SEO odaklı proje portföy sistemi",
        "Gelecekteki içerik büyümesini destekleyen ölçeklenebilir mimari",
        "Lüks peyzaj markalarıyla uyumlu premium görsel sunum",
        "Peyzaj mimarlığı hizmetleri için artırılmış organik görünürlük",
        "Masaüstü, tablet ve mobil cihazlarda optimize edilmiş kullanıcı deneyimi",
        "Yüksek Lighthouse skorlarına sahip hızlı çalışan Next.js altyapısı",
      ],

      testimonial: {
        content:
          "Ortaya çıkan web sitesi tasarım anlayışımızı mükemmel şekilde yansıtıyor. Çok dilli yapı ve premium sunum sayesinde projelerimizi hem yerel hem de uluslararası müşterilere profesyonel biçimde sunabiliyoruz.",
        author: "Proje Sahibi",
        company: "Flora Adında",
      },

      adminPanel: {
        title: "İçerik Mimarisi",
        content:
          "Portföyün gelecekte büyümesini desteklemek amacıyla ölçeklenebilir bir proje mimarisi oluşturuldu. Her proje; lokalize içerikler, SEO metaverileri, görsel galeriler, proje detayları ve hem kullanıcılar hem de arama motorları için optimize edilmiş yapılandırılmış bilgiler içermektedir.",
      },

      faq: [
        {
          question: "Flora Adında web sitesi projesinin temel amacı neydi?",
          answer:
            "Amaç, peyzaj mimarlığı projelerini profesyonel şekilde sunabilecek, çok dilli SEO desteğine sahip ve uzun vadede ölçeklenebilecek premium bir dijital platform oluşturmaktı.",
        },
        {
          question: "Web sitesi uluslararası ziyaretçileri destekliyor mu?",
          answer:
            "Evet. Platform Türkçe, İngilizce ve Rusça dilleri için tam lokalizasyon desteği sunmaktadır. Buna çevrilmiş URL yapıları ve SEO metaverileri de dahildir.",
        },
        {
          question: "Web sitesinde SEO nasıl uygulanmıştır?",
          answer:
            "Tüm sayfalar ve proje içerikleri özel metadata yapıları, lokalize slug'lar, optimize edilmiş görseller, semantik içerik hiyerarşisi ve arama motoru dostu teknik altyapı ile geliştirilmiştir.",
        },
        {
          question: "Geliştirme sürecinde hangi teknolojiler kullanıldı?",
          answer:
            "Proje; Next.js, TypeScript, Tailwind CSS, next-intl ve Vercel kullanılarak performans, ölçeklenebilirlik ve SEO odaklı şekilde geliştirilmiştir.",
        },
      ],

      images: [
        "/images/projects/flora-home.webp",
        "/images/projects/flora-projects.webp",
        "/images/projects/flora-contact.webp",
      ],

      coverImage: "/images/projects/flora-home.webp",

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "SEO Mimarisi",
        "Responsive Tasarım",
      ],

      publishedAt: "2026-06-01",

      updatedAt: "2026-06-05",
    },
    {
      id: "1009",
      slug: "mira-bistro-dijital-restoran-sistemi",

      title: "Mira Bistro Dijital Restoran Sistemi",
      shortDescription:
        "Premium çok dilli restoran web sitesi, QR menü sistemi, rezervasyon altyapısı ve özel yönetim paneli.",

      seoTitle: "Mira Bistro Dijital Restoran Sistemi | Bravix Creative",
      seoDescription:
        "Next.js ve Supabase ile geliştirilen premium restoran dijital deneyimi. QR menü, rezervasyon sistemi, yönetim paneli ve çok dilli yapı.",
      keywords: [
        "restoran web sitesi",
        "qr menü sistemi",
        "restoran yönetim paneli",
        "rezervasyon sistemi",
        "çok dilli restoran sitesi",
        "bravix creative",
      ],

      client: "Mira Bistro",
      type: "web-design",
      category: "Restoran Dijital Sistemi",
      industry: "Yeme İçme",
      serviceType: "Restoran Dijital Çözümleri",

      description:
        "Mira Bistro, modern restoran markaları için geliştirilen premium bir dijital restoran deneyim sistemidir. Proje; public restoran web sitesi, çok dilli QR menü, rezervasyon sistemi, masa bazlı QR altyapısı ve özel yönetim panelini bir araya getirir.",
      challenge:
        "Amaç sadece bir restoran web sitesi oluşturmak değildi. Sistem; çok dilli kullanıcı deneyimini desteklemeli, işletme sahibinin menüyü yönetebilmesini sağlamalı, masalara özel QR kod üretmeli ve rezervasyon taleplerini merkezi şekilde toplamalıydı.",
      solution:
        "Next.js ve Supabase kullanılarak uçtan uca dijital restoran sistemi geliştirildi. Public tarafta Hakkımızda, Galeri, Menü, İletişim ve Rezervasyon sayfaları oluşturuldu. Yönetim paneli ile ürün, kategori, masa ve rezervasyon yönetimi sağlandı. Her masa için markalı QR PNG çıktıları üretilebilmektedir.",
      process:
        "Proje premium restoran marka dili ve mobile-first QR menü deneyimiyle başladı. Public yapı planlandıktan sonra Supabase entegrasyonu ile ürünler, kategoriler, masalar, rezervasyonlar ve görsel yönetimi geliştirildi. Sonrasında admin panel, responsive optimizasyonlar, SEO yapısı ve production hazırlıkları tamamlandı.",
      results: [
        "Tam responsive premium restoran web sitesi",
        "TR, EN ve RU destekli çok dilli QR menü deneyimi",
        "Ürün, kategori, masa ve rezervasyon yönetimi sağlayan özel admin paneli",
        "Masalara özel markalı QR PNG indirme sistemi",
        "Rezervasyon taleplerinin web sitesi üzerinden toplanması",
      ],

      testimonial: {
        content:
          "Proje, klasik restoran web sitesi fikrini QR menü, rezervasyon sistemi ve profesyonel yönetim paneliyle tam kapsamlı dijital deneyime dönüştürdü.",
        author: "Bravix Creative Ekibi",
        company: "Mira Bistro Demo",
      },

      adminPanel: {
        title: "Özel Yönetim Paneli",
        content:
          "Yönetim paneli sayesinde restoran sahibi ürünleri, kategorileri, masa QR kodlarını ve rezervasyon taleplerini tek panel üzerinden yönetebilir. Sistem mobil uyumlu ve günlük operasyon kullanımına uygundur.",
      },

      faq: [
        {
          question: "QR menü sistemi sipariş alıyor mu?",
          answer:
            "Hayır. Varsayılan yapı yalnızca menü görüntüleme ve masa bazlı erişim deneyimine odaklanır. Online sipariş sistemi ihtiyaç halinde ayrıca geliştirilebilir.",
        },
        {
          question: "Restoran kendi menüsünü güncelleyebilir mi?",
          answer:
            "Evet. Ürünler, kategoriler, fiyatlar, görseller ve masa QR verileri yönetim paneli üzerinden güncellenebilir.",
        },
        {
          question: "Sistem çok dilli mi?",
          answer:
            "Evet. Public web sitesi ve QR menü sistemi Türkçe, İngilizce ve Rusça dillerini desteklemektedir.",
        },
      ],

      images: [
        "/images/projects/mira-bistro.webp",
        "/images/projects/mira-bistro-admin.webp",
        "/images/projects/mira-bistro-qr.webp",
      ],
      coverImage: "/images/projects/mira-bistro.webp",
      liveUrl: "https://mira-bistro.vercel.app/tr",
      viewLiveSite: "Siteyi Gör",

      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],

      publishedAt: "2026-05-25",
      updatedAt: "2026-05-25",
    },
    {
      id: "1010",
      slug: "erzenler-et-sofrasi-dijital-restoran-sistemi",
      title: "Erzenler Et Sofrası — Dijital Restoran Sistemi",
      shortDescription:
        "Online sipariş, QR menü, çoklu dil desteği ve yönetim paneli bulunan mobil öncelikli restoran platformu.",
      seoTitle:
        "Erzenler Et Sofrası Dijital Restoran Sistemi | Bravix Creative",
      seoDescription:
        "Erzenler Et Sofrası için geliştirilen online sipariş, QR menü, çoklu dil desteği ve yönetim paneline sahip modern restoran web sitesi.",
      keywords: [
        "restoran web sitesi",
        "online sipariş sistemi",
        "QR menü",
        "restoran yönetim paneli",
        "mobil uyumlu restoran sitesi",
        "Bravix Creative",
      ],
      client: "Erzenler Et Sofrası",
      type: "web-development",
      category: "Restoran Web Sitesi",
      industry: "Restoran & Yeme İçme",
      serviceType: "Web Tasarım & Yazılım",
      description:
        "Erzenler Et Sofrası için geliştirilen bu dijital restoran sistemi, markanın geleneksel lezzet deneyimini modern, hızlı ve kullanıcı dostu bir dijital yapıya taşıyor.",
      challenge:
        "Restoranın yalnızca tanıtım yapan bir web sitesine değil; müşterilerin menüyü kolayca inceleyebileceği, online sipariş verebileceği, masadan QR menüye ulaşabileceği ve WhatsApp üzerinden hızlı iletişim kurabileceği kapsamlı bir sisteme ihtiyacı vardı.",
      solution:
        "Mobil öncelikli bir restoran deneyimi tasarladık ve geliştirdik. Sistem; online sipariş, QR menü, çoklu dil desteği, ödeme yöntemi yönetimi, WhatsApp entegrasyonu ve sipariş, ürün, kategori, masa ve restoran ayarlarının yönetilebildiği admin panelini içeriyor.",
      process:
        "Proje gerçek restoran operasyonları düşünülerek planlandı: müşteri deneyimi, mobil menü gezintisi, sipariş akışı, ödeme seçenekleri, QR masa yapısı ve yönetim paneli kullanılabilirliği. Her ekran, hem müşteri hem de restoran ekibi için süreci kolaylaştıracak şekilde tasarlandı.",
      results: [
        "Mobil öncelikli restoran web sitesi",
        "Online sipariş sistemi",
        "Masa bazlı QR menü yapısı",
        "Türkçe, İngilizce, Rusça ve Arapça dil desteği",
        "Sipariş, ürün, kategori ve masa yönetimi için admin paneli",
        "WhatsApp iletişim ve rezervasyon akışı",
        "SEO uyumlu ve performans odaklı altyapı",
      ],
      testimonial: {
        content:
          "Bu sistem restoranımızın dijital görünümünü çok daha profesyonel hale getirdi. Müşterilerimizin menüye ulaşması, sipariş vermesi ve bizimle iletişime geçmesi artık çok daha kolay.",
        author: "Erzenler Et Sofrası",
        company: "Restoran Ekibi",
      },
      adminPanel: {
        title: "Restoran Yönetim Paneli",
        content:
          "Admin paneli sayesinde restoran ekibi siparişleri, ürünleri, kategorileri, masaları, QR menüleri, ödeme yöntemlerini ve temel restoran ayarlarını tek panelden kolayca yönetebilir.",
      },
      faq: [
        {
          question: "Web sitesinde online sipariş sistemi var mı?",
          answer:
            "Evet. Müşteriler menüyü inceleyebilir, ürünleri sepete ekleyebilir ve online sipariş akışını tamamlayabilir.",
        },
        {
          question: "QR menü sistemi dahil mi?",
          answer:
            "Evet. Masa bazlı QR menü yapısı ile müşteriler restoranda menüye hızlıca ulaşabilir.",
        },
        {
          question: "Çoklu dil desteği var mı?",
          answer:
            "Evet. Sistem Türkçe, İngilizce, Rusça ve Arapça dil seçeneklerini destekler.",
        },
      ],
      images: [
        "/images/projects/erzenler/erzenler-hero.webp",
        "/images/projects/erzenler/erzenler-menu.webp",
        "/images/projects/erzenler/erzenler-admin.webp",
        "/images/projects/erzenler/erzenler-payments.webp",
      ],
      coverImage: "/images/projects/erzenler/erzenler-cover.webp",
      liveUrl: "https://erzenleretsofrasi.com.tr",
      viewLiveSite: "Canlı Siteyi Gör",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Çoklu Dil",
        "SEO",
        "Admin Panel",
        "QR Menü",
      ],
      publishedAt: "2026-07-04",
      updatedAt: "2026-07-04",
    },
    {
      id: "1011",
      slug: "lumea-premium-shopify-cilt-bakim-magazasi",

      title: "LUMEA — Premium Shopify Cilt Bakım Mağazası",

      shortDescription:
        "Özel storefront tasarımı, ürün keşfi, dinamik içerik yapıları ve mobil öncelikli alışveriş deneyimi sunan premium bir Shopify e-ticaret projesi.",

      seoTitle: "LUMEA Premium Shopify Cilt Bakım Mağazası | Bravix Creative",

      seoDescription:
        "Bravix Creative tarafından LUMEA için geliştirilen; özel Shopify tasarımı, Liquid özelleştirmeleri, dinamik koleksiyon yapıları, mobil öncelikli UX ve dönüşüm odaklı alışveriş akışları içeren premium e-ticaret projesi.",

      keywords: [
        "Shopify geliştirme",
        "Shopify mağaza tasarımı",
        "özel Shopify tema",
        "Shopify Liquid geliştirme",
        "Kore cilt bakımı e-ticaret",
        "kozmetik e-ticaret sitesi",
        "Shopify tema özelleştirme",
        "mobil öncelikli Shopify mağazası",
        "e-ticaret UX tasarımı",
        "Bravix Creative",
      ],

      client: "LUMEA — Bravix Creative Demo Projesi",

      type: "ecommerce-development",

      category: "Shopify E-Ticaret",

      industry: "Güzellik & Cilt Bakımı",

      serviceType: "Shopify Tasarım & Geliştirme",

      description:
        "LUMEA, Kore cilt bakımı markası için oluşturulmuş premium bir Shopify e-ticaret konseptidir. Proje; editorial görsel yön, ürün odaklı hikâye anlatımı, özel Shopify geliştirme ve dönüşüm odaklı alışveriş UX'ini bir araya getirerek bir güzellik markasının standart storefront şablonlarının ötesine nasıl taşınabileceğini gösterir.",

      challenge:
        "Amaç, standart bir Shopify teması gibi görünmeyen özgün bir mağaza oluşturmaktı. Kore cilt bakım ürünleri güçlü bir görsel sunum, anlaşılır ürün keşfi, güven veren ürün bilgileri ve akıcı bir mobil alışveriş deneyimi gerektiriyor. Temel zorluk, premium editorial estetik ile pratik e-ticaret fonksiyonlarını ve ölçeklenebilir Shopify içerik yönetimini dengeli şekilde bir araya getirmekti.",

      solution:
        "Özgün bir görsel sistem, responsive düzenler, özel Liquid section'ları, dinamik içerik yapıları, ürün ve koleksiyon deneyimleri ve sadeleştirilmiş sepet etkileşimlerinden oluşan özel bir Shopify storefront tasarlayıp geliştirdik. Cilt ihtiyaçları gibi tekrar kullanılabilir içerikleri yönetmek için Shopify Metaobjects yapısından faydalanırken, özel storefront bileşenleri ile mağazayı daha özgün ve marka odaklı hale getirdik.",

      process:
        "Proje; marka yönü ve storefront mimarisiyle başladı, ardından koleksiyon yapısı, ürün sunumu, navigasyon ve mobil alışveriş akışları planlandı. Sonrasında Liquid kullanarak Shopify section ve component'lerini özelleştirdik, içerik yönetimini kolaylaştıracak dinamik yapılar kurduk, ürün kartları ve merchandising deneyimini geliştirdik ve müşteri yolculuğundaki sürtünmeyi azaltmak için sepet deneyimini optimize ettik.",

      results: [
        "Kore cilt bakımı markası için premium Shopify storefront",
        "Liquid ile geliştirilen özel Shopify tema section'ları",
        "Shopify Metaobjects ile dinamik içerik yapısı",
        "Ürün keşfine göre optimize edilmiş ürün ve koleksiyon deneyimi",
        "Mobil öncelikli responsive alışveriş deneyimi",
        "Özel ürün kartları ve merchandising yapısı",
        "AJAX sepete ekleme ve cart drawer alışveriş akışı",
        "Kolay içerik yönetimi için yeniden kullanılabilir storefront section'ları",
        "SEO'ya hazır ürün, koleksiyon ve sayfa yapısı",
        "Yeni ürünler, koleksiyonlar ve marka içerikleri için ölçeklenebilir altyapı",
      ],

      faq: [
        {
          question: "LUMEA Shopify ile mi geliştirildi?",
          answer:
            "Evet. LUMEA; özel storefront tasarımı, tema özelleştirmeleri, Liquid geliştirme, dinamik içerik yapıları ve özel alışveriş etkileşimleri içeren bir Shopify e-ticaret projesi olarak geliştirildi.",
        },
        {
          question: "LUMEA standart bir Shopify temasına mı dayanıyor?",
          answer:
            "Shopify temel e-ticaret altyapısını sağlıyor; ancak storefront, standart bir tema uygulaması olarak bırakılmadı. Düzenler, section'lar, ürün sunumu, içerik yapıları ve marka odaklı UX kapsamlı şekilde özelleştirildi.",
        },
        {
          question: "Projede özel Shopify Liquid geliştirme var mı?",
          answer:
            "Evet. LUMEA marka deneyimine özel düzen ve fonksiyonlar oluşturmak için özel Liquid section'ları ve yeniden kullanılabilir storefront component'leri geliştirildi.",
        },
        {
          question: "Mağazada Shopify Metaobjects kullanıldı mı?",
          answer:
            "Evet. Cilt ihtiyaçları ve mağaza içi merchandising gibi içerikleri yapılandırılmış ve yeniden kullanılabilir şekilde yönetmek için Shopify Metaobjects kullanıldı.",
        },
        {
          question: "Storefront mobil alışveriş için optimize edildi mi?",
          answer:
            "Evet. Proje responsive düzenler, ürün gezinme deneyimi, navigasyon, ürün kartları ve sepet etkileşimleri dahil olmak üzere mobil öncelikli yaklaşımla tasarlandı.",
        },
        {
          question: "Projede özel bir sepet deneyimi bulunuyor mu?",
          answer:
            "Evet. Mağaza, müşteriyi gereksiz yere başka bir sayfaya yönlendirmeden alışveriş akışı içinde tutmak için AJAX tabanlı sepete ekleme ve cart drawer deneyimi içeriyor.",
        },
      ],

      images: [
        "/images/projects/lumea/lumea-hero.webp",
        "/images/projects/lumea/lumea-homepage.webp",
        "/images/projects/lumea/lumea-products.webp",
        "/images/projects/lumea/lumea-mobile.webp",
      ],

      coverImage: "/images/projects/lumea/lumea-cover.webp",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Shopify Metaobjects",
        "AJAX Cart",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-11",

      updatedAt: "2026-08-20",
    },
    {
      id: "1012",
      slug: "lumbia-shopify-fashion-store",

      title: "LUMBIA — Shopify Moda Mağazası Yenileme",

      shortDescription:
        "Premium storefront tasarımı, özel Shopify bölümleri, geliştirilmiş ürün sunumu ve responsive alışveriş deneyimiyle yenilenen bir Shopify moda mağazası.",

      seoTitle: "LUMBIA Shopify Moda Mağazası Yenileme | Bravix Creative",

      seoDescription:
        "LUMBIA için gerçekleştirilen Shopify mağaza yenileme projesi; özel Liquid bölümleri, premium ürün sayfaları, koleksiyon iyileştirmeleri, responsive UX ve yayına hazırlık optimizasyonlarını kapsıyor.",

      keywords: [
        "Shopify geliştirme",
        "Shopify mağaza yenileme",
        "Shopify moda mağazası",
        "Shopify tema özelleştirme",
        "Shopify Liquid geliştirme",
        "moda e-ticaret sitesi",
        "Shopify ürün sayfası tasarımı",
        "Shopify koleksiyon tasarımı",
        "mobil Shopify mağazası",
        "Bravix Creative",
      ],

      client: "LUMBIA",

      type: "ecommerce-development",

      category: "Shopify E-Ticaret",

      industry: "Moda & Aksesuar",

      serviceType: "Shopify Yenileme & Geliştirme",

      description:
        "LUMBIA, kapsamlı bir Shopify yenileme çalışmasıyla geliştirilen moda ve aksesuar e-ticaret mağazasıdır. Proje; mevcut storefront'u masaüstü ve mobilde daha premium, tutarlı ve dönüşüm odaklı bir alışveriş deneyimine dönüştürmeye odaklandı.",

      challenge:
        "Mevcut Shopify mağazası temel e-ticaret altyapısına sahipti ancak storefront'un daha güçlü bir görsel kimliğe, daha iyi ürün sunumuna, geliştirilmiş responsive davranışlara ve daha tutarlı bir müşteri yolculuğuna ihtiyacı vardı. Amaç, mevcut Shopify altyapısını gereksiz yere yeniden kurmadan mağazanın genel deneyimini daha üst seviyeye taşımaktı.",

      solution:
        "Mevcut Shopify storefront'unu yeni bir görsel yön, özel Liquid bölümleri, geliştirilmiş hero deneyimi, yenilenen ürün kartları, iyileştirilmiş koleksiyon düzenleri ve daha premium bir ürün detay deneyimiyle yeniden tasarladık. Ayrıca responsive davranışları geliştirdik, ürün görselleri ile fiyat sunumunu standartlaştırdık ve mağaza genelinde daha bütünsel bir marka deneyimi oluşturduk.",

      process:
        "Proje, mevcut Shopify mağazasının ve tema yapısının incelenmesiyle başladı. Tüm e-ticaret altyapısını yeniden oluşturmak yerine görsel kalite ve alışveriş UX'i üzerinde en yüksek etkiyi sağlayacak alanları belirledik. Ardından önemli storefront alanları için özel bölümler geliştirdik; koleksiyon ve ürün sayfalarını iyileştirdik, responsive düzenlemeleri tamamladık, içerikleri entegre ettik ve son aşamada mağazayı yayına hazır hale getirmek için genel kontroller gerçekleştirdik.",

      results: [
        "Mevcut Shopify storefront'un kapsamlı görsel yenilenmesi",
        "Liquid ile geliştirilen özel Shopify bölümleri",
        "Yenilenen ana sayfa ve premium hero deneyimi",
        "Geliştirilmiş ürün kartları ve koleksiyon sunumu",
        "Premium ürün detay sayfası deneyimi",
        "Daha net fiyat, indirim ve ürün bilgisi hiyerarşisi",
        "Mobil ve masaüstü için responsive optimizasyon",
        "Geliştirilmiş ürün görselleri ve görsel tutarlılık",
        "Özel FAQ, marka içeriği ve destekleyici storefront bölümleri",
        "Yenilenen footer ve newsletter deneyimi",
        "Hakkımızda sayfası entegrasyonu",
        "Storefront QA ve yayına hazırlık optimizasyonu",
      ],

      faq: [
        {
          question: "LUMBIA Shopify altyapısı üzerinde mi çalışıyor?",
          answer:
            "Evet. LUMBIA Shopify altyapısını kullanıyor. Proje kapsamında mevcut e-ticaret altyapısı korunarak storefront yeniden tasarlandı ve özelleştirildi.",
        },
        {
          question: "Mevcut Shopify teması özelleştirildi mi?",
          answer:
            "Evet. Mevcut tema temel olarak kullanılırken önemli storefront alanları özel Liquid bölümleri ve markaya uygun düzenlerle yeniden tasarlandı ve geliştirildi.",
        },
        {
          question: "Projede özel Shopify geliştirme yapıldı mı?",
          answer:
            "Evet. Standart tema yapısının gerekli tasarım esnekliğini sağlamadığı alanlarda özel Shopify bölümleri ve Liquid tabanlı bileşenler geliştirildi.",
        },
        {
          question: "Ürün ve koleksiyon sayfaları yeniden tasarlandı mı?",
          answer:
            "Evet. Ürün kartları, koleksiyon sunumu, fiyat hiyerarşisi, ürün görselleri ve ürün detay deneyimi daha temiz ve premium bir alışveriş yolculuğu oluşturmak için geliştirildi.",
        },
        {
          question: "Mağaza mobil cihazlar için optimize edildi mi?",
          answer:
            "Evet. Ana sayfa, koleksiyonlar, ürün sayfaları, navigasyon, görseller ve diğer önemli storefront bölümlerinin mobil davranışları incelendi ve optimize edildi.",
        },
        {
          question: "LUMBIA mağazası yayına hazır hale getirildi mi?",
          answer:
            "Evet. Projenin son aşamasında responsive kontroller, görsel tutarlılık incelemeleri, storefront QA ve yayına hazırlık düzenlemeleri gerçekleştirildi.",
        },
      ],

      images: [
        "/images/projects/lumbia/lumbia-hero.webp",
        "/images/projects/lumbia/lumbia-homepage.webp",
        "/images/projects/lumbia/lumbia-collection.webp",
        "/images/projects/lumbia/lumbia-product.webp",
        "/images/projects/lumbia/lumbia-mobile.webp",
      ],

      coverImage: "/images/projects/lumbia/lumbia-cover.webp",

      liveUrl: "https://lumbia.com.tr/",
      viewLiveSite: "Canlı Siteyi Gör",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Custom Sections",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-20",

      updatedAt: "2026-08-20",
    },
    {
      id: "1013",
      slug: "bravix-resource-vault",

      title: "Bravix Resource Vault — Full-Stack Kaynak Platformu",

      shortDescription:
        "Kimlik doğrulama, kaydedilen kaynaklar, kullanıcı gönderimleri, kategori filtreleme ve rol tabanlı yönetim özelliklerine sahip full-stack kaynak keşif platformu.",

      seoTitle:
        "Bravix Resource Vault Full-Stack Web Uygulaması | Bravix Creative",

      seoDescription:
        "Next.js, TypeScript ve Supabase ile geliştirilen; kullanıcı girişi, kaydedilen kaynaklar, kaynak gönderimi, kategori filtreleme, korumalı sayfalar ve yönetici moderasyonu sunan full-stack kaynak platformu.",

      keywords: [
        "full-stack web uygulaması",
        "Next.js uygulama geliştirme",
        "Supabase geliştirme",
        "dijital kaynak platformu",
        "kaynak dizini",
        "kullanıcı giriş sistemi",
        "yönetim paneli",
        "rol tabanlı yetkilendirme",
        "web uygulama geliştirme",
        "Bravix Creative",
      ],

      client: "Bravix Creative",

      type: "web-development",

      category: "Web Uygulaması",

      industry: "Dijital Ürünler & Kaynaklar",

      serviceType: "Full-Stack Web Uygulama Geliştirme",

      description:
        "Bravix Resource Vault, kullanıcıların yüksek kaliteli dijital araçları ve kaynakları tek bir platform üzerinden keşfetmesini, düzenlemesini, kaydetmesini ve yeni kaynaklar önermesini sağlayan full-stack bir web uygulamasıdır. Platform; modern ve responsive kullanıcı deneyimini kimlik doğrulama, kullanıcıya özel özellikler, kaynak gönderim süreçleri ve yönetici moderasyonu ile bir araya getirir.",

      challenge:
        "Amaç yalnızca statik bir kaynak dizini oluşturmak değildi. Platformun aranabilir ve kategorize edilmiş içerik sunması, kullanıcı hesaplarını desteklemesi, kişiselleştirilmiş kaydedilen kaynaklar sağlaması, korumalı işlemleri yönetmesi ve kullanıcıların gönderdiği kaynakları bir onay sürecinden geçirmesi gerekiyordu. Tüm bunların hızlı, sade ve kolay kullanılabilir bir arayüz içinde çalışması hedeflendi.",

      solution:
        "Next.js, TypeScript, Tailwind CSS ve Supabase kullanılarak responsive ve full-stack bir web uygulaması tasarlanıp geliştirildi. Platform; e-posta ve şifre ile kimlik doğrulama, korumalı sayfalar, kullanıcıya özel kayıtlar, kategori filtreleme, kaynak gönderimi, rol tabanlı yönetici erişimi ve gönderilen kaynakların incelenebildiği bir yönetim paneli içeriyor. Supabase Row Level Security politikaları ile veri erişimi ve kullanıcıya özel işlemler güvenli hale getirildi.",

      process:
        "Proje üç temel deneyim etrafında yapılandırıldı: kaynak keşfi, giriş yapmış kullanıcı işlemleri ve yönetici moderasyonu. Öncelikle içerik ve kategori yapısı oluşturuldu, ardından responsive arayüz ve arama deneyimi geliştirildi. Sonraki aşamada Supabase kimlik doğrulama ve veritabanı entegrasyonu tamamlandı; korumalı sayfalar, kaydedilen kaynaklar, kaynak gönderim akışı, rol tabanlı yetkilendirme, RLS politikaları ve yönetim paneli sisteme dahil edildi. Uygulama son olarak production ortamına hazırlanarak Vercel üzerinde yayına alındı.",

      results: [
        "Responsive full-stack kaynak keşif platformu",
        "Supabase ile e-posta ve şifre tabanlı kullanıcı girişi",
        "Giriş gerektiren işlemler için korumalı sayfalar",
        "Kullanıcıya özel kaydedilen kaynaklar ve favoriler",
        "Arama ve kategori bazlı kaynak filtreleme",
        "Kayıtlı kullanıcılar için kaynak gönderim sistemi",
        "Rol tabanlı yönetici erişimi",
        "Kaynak moderasyonu için yönetim paneli",
        "Onaylama, reddetme ve silme işlemleri",
        "Yönetici kullanıcı yönetimi",
        "Supabase veritabanı ve Row Level Security politikaları",
        "Vercel üzerinde production deployment",
      ],

      adminPanel: {
        title: "Kaynak Moderasyonu & Yönetim Paneli",
        content:
          "Yönetim paneli; kullanıcılar tarafından gönderilen kaynakların incelenmesi, onaylanması, reddedilmesi veya silinmesi ve yönetici kullanıcıların yönetilmesi için rol tabanlı erişim sağlar. Supabase Authentication ve Row Level Security politikaları, yönetim işlemlerinin ve kullanıcıya özel verilerin güvenliğini destekler.",
      },

      faq: [
        {
          question:
            "Bravix Resource Vault kullanıcı giriş sistemi içeriyor mu?",
          answer:
            "Evet. Kullanıcılar Supabase Authentication altyapısı üzerinden hesap oluşturabilir, giriş yapabilir, çıkış yapabilir ve giriş gerektiren özelliklere erişebilir.",
        },
        {
          question: "Kullanıcılar kaynakları kaydedebilir mi?",
          answer:
            "Evet. Giriş yapan kullanıcılar kaynakları kendi hesaplarına kaydedebilir ve kişiselleştirilmiş kayıtlı kaynak listelerine erişebilir.",
        },
        {
          question: "Kullanıcılar yeni kaynak gönderebilir mi?",
          answer:
            "Evet. Kayıtlı kullanıcılar korumalı kaynak gönderim akışını kullanarak yönetici incelemesine sunulmak üzere yeni kaynaklar önerebilir.",
        },
        {
          question: "Platformda yönetim paneli bulunuyor mu?",
          answer:
            "Evet. Rol tabanlı yöneticiler, gönderilen kaynakları özel yönetim panelinden inceleyebilir; onaylayabilir, reddedebilir veya silebilir.",
        },
        {
          question: "Kullanıcı ve yönetici verileri nasıl korunuyor?",
          answer:
            "Kimlik doğrulama, yetkilendirme, veritabanı erişimi ve kullanıcıya özel işlemler Supabase üzerinden yönetilir. Row Level Security politikaları ve rol tabanlı erişim kontrolleri kullanılır.",
        },
        {
          question: "Uygulama canlı olarak kullanılabilir mi?",
          answer:
            "Evet. Bravix Resource Vault Vercel üzerinde production ortamında yayınlanmış ve canlı olarak erişilebilir durumdadır.",
        },
      ],

      images: [
        "/images/projects/resource-vault/resource-vault-hero.webp",
        "/images/projects/resource-vault/resource-vault-homepage.webp",
        "/images/projects/resource-vault/resource-vault-resources.webp",
        "/images/projects/resource-vault/resource-vault-auth.webp",
        "/images/projects/resource-vault/resource-vault-admin.webp",
      ],

      coverImage: "/images/projects/resource-vault/resource-vault-cover.webp",

      viewLiveSite: "Canlı Siteyi Görüntüle",

      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Row Level Security",
        "Admin Dashboard",
        "Vercel",
      ],

      publishedAt: "2026-09-11",

      updatedAt: "2026-09-11",
    },
    {
      id: "1014",
      slug: "yetis-ajans-event-workforce-platform",

      title: "Yetiş Ajans — Etkinlik Personeli & Operasyon Yönetim Platformu",

      shortDescription:
        "Personel, müşteri ve yönetici deneyimlerini tek ekosistemde birleştiren; PWA, teklif yönetimi, etkinlik operasyonları ve dijital pazarlama altyapısına sahip full-stack platform.",

      seoTitle:
        "Yetiş Ajans Etkinlik Personeli & Operasyon Platformu | Bravix Creative",

      seoDescription:
        "Yetiş Ajans için Next.js ve Supabase ile geliştirilen; personel portalı, müşteri portalı, admin paneli, etkinlik ve teklif yönetimi, PWA, SEO ve reklam dönüşüm altyapısını bir araya getiren full-stack platform.",

      keywords: [
        "etkinlik personeli yönetim sistemi",
        "operasyon yönetim platformu",
        "personel portalı",
        "müşteri portalı",
        "admin panel geliştirme",
        "PWA geliştirme",
        "Next.js web uygulaması",
        "Supabase uygulaması",
        "rol tabanlı web uygulaması",
        "etkinlik yönetim sistemi",
        "iş gücü yönetim platformu",
        "özel web uygulaması",
        "Bravix Creative",
      ],

      client: "Yetiş Ajans",

      type: "web-development",

      category: "Özel Web Uygulaması",

      industry: "Etkinlik, Organizasyon & Personel Yönetimi",

      serviceType: "Full-Stack Web Uygulaması & Operasyon Platformu",

      description:
        "Yetiş Ajans için geliştirilen platform, klasik bir kurumsal web sitesinin ötesinde; etkinlik personeli, müşteriler ve ajans yönetimini tek bir dijital ekosistemde buluşturan full-stack bir operasyon platformudur. Public web sitesi, personel portalı, müşteri portalı ve merkezi admin paneli aynı sistem içerisinde çalışır. Platform; personel başvurularından etkinlik yönetimine, kadro oluşturmadan teklif taleplerine, hizmet taleplerinden bildirimlere kadar ajansın temel operasyonlarını dijitalleştirirken PWA, SEO, Google Ads ve Meta reklam altyapısıyla büyüme tarafını da destekler.",

      challenge:
        "Yetiş Ajans'ın ihtiyacı yalnızca yeni bir web sitesi değildi. Operasyonun merkezinde üç farklı kullanıcı grubu bulunuyordu: personel, müşteri ve ajans yönetimi. Personel başvurularının alınması, profillerin yönetilmesi, uygun personelin etkinliklerle eşleştirilmesi, müşterilerin kadro oluşturması, hizmet ve teklif taleplerinin alınması ve tüm sürecin ajans tarafından kontrol edilmesi gerekiyordu. Aynı zamanda sistemin yeni müşteri ve personel kazanımı sağlayan güçlü bir dijital pazarlama kanalına dönüşmesi hedeflendi.",

      solution:
        "Bravix Creative olarak Next.js ve Supabase üzerinde rol tabanlı, merkezi bir platform tasarladık. Personeller kendi profillerini oluşturabilir, yetkinliklerini tanımlayabilir, etkinlikleri keşfedebilir ve uygun etkinliklere başvurabilir. Müşteriler ihtiyaçlarına uygun personelleri inceleyebilir, etkinlik kadroları oluşturabilir ve teklif talebi gönderebilir. Yönetim ekibi ise personel, müşteri, etkinlik, başvuru, kadro, hizmet talebi ve teklif süreçlerini merkezi admin panelinden yönetebilir. Bu operasyon altyapısını responsive public website, PWA deneyimi, bildirim sistemi, SEO mimarisi ve reklam dönüşüm takibiyle birleştirdik.",

      process:
        "Proje ilk olarak kullanıcı rolleri ve gerçek operasyon akışları üzerinden modellendi. Personel, müşteri ve yönetici için farklı yetki seviyeleri ve kullanıcı yolculukları oluşturuldu. Ardından Supabase Authentication, PostgreSQL, Storage ve Row Level Security üzerine veri ve güvenlik mimarisi kuruldu. Personel başvuruları, etkinlikler, müşteri kadroları, hizmet talepleri ve teklif süreçleri geliştirildikten sonra public website ve hizmet sayfaları sisteme bağlandı. Son aşamada PWA deneyimi, bildirim akışları, SEO altyapısı, Google Ads ve Meta kampanyaları için dönüşüm odaklı pazarlama altyapısı hazırlanarak platform production ortamına taşındı.",

      platformArchitecture: {
        title: "Tek Platform, Üç Farklı Kullanıcı Deneyimi",
        content:
          "Platform; personel, müşteri ve yönetici kullanıcılarının farklı ihtiyaçlarını aynı veri ve uygulama mimarisi üzerinde yönetir. Her kullanıcı rolü yalnızca kendi iş akışına ve yetkili olduğu verilere erişirken, admin tarafı tüm operasyonu merkezi olarak kontrol eder.",
      },

      personnelPortal: {
        title: "Personel Portalı",
        content:
          "Personeller platform üzerinden başvuru yapabilir, onay sürecinden geçebilir, profillerini ve mesleki bilgilerini yönetebilir, etkinlikleri keşfedebilir ve uygun etkinliklere başvurabilir. Başvuru durumları sistem üzerinden takip edilir ve personel ihtiyaçlarına göre etkinlik deneyimi kişiselleştirilebilir.",
      },

      customerPortal: {
        title: "Müşteri Portalı",
        content:
          "Kurumsal müşteriler etkinlik ihtiyaçlarını oluşturabilir, uygun personelleri profil ve yetkinlik bilgileriyle inceleyebilir, ihtiyaçlarına göre kadro oluşturabilir ve teklif talebi gönderebilir. Personel, gün ve hizmet seçimleri operasyonel teklif sürecinin dijital ortamda yönetilmesini sağlar.",
      },

      adminPanel: {
        title: "Merkezi Operasyon & Yönetim Paneli",
        content:
          "Admin paneli; personel başvuruları, personel profilleri, müşteriler, etkinlikler, kadrolar, hizmet talepleri, teklifler ve bildirimler dahil olmak üzere platformun temel operasyonlarını tek merkezden yönetmek için geliştirildi. Rol tabanlı erişim ve Supabase güvenlik politikaları yönetim işlemlerini korurken mobil uyumlu admin deneyimi operasyonun farklı cihazlardan sürdürülebilmesini sağlar.",
      },

      pwaExperience: {
        title: "PWA & Mobil Deneyim",
        content:
          "Platform Progressive Web App yaklaşımıyla mobil cihazlarda uygulama benzeri bir deneyim sunar. Kullanıcılar platformu desteklenen cihazlarda ana ekranlarına ekleyebilir ve özellikle personel tarafında etkinlik keşfi ile operasyonel akışlara daha hızlı erişebilir.",
      },

      growthInfrastructure: {
        title: "SEO & Dijital Büyüme Altyapısı",
        content:
          "Proje yalnızca operasyonel kullanım için değil, yeni müşteri ve personel kazanımı için de tasarlandı. Hizmet odaklı landing page yapısı, teknik SEO, sitemap ve robots altyapısının yanında Google Ads ve Meta kampanyaları için dönüşüm odaklı yapı hazırlandı. Form, telefon ve WhatsApp gibi yüksek değerli aksiyonlar dijital pazarlama stratejisinin parçası olarak ele alındı.",
      },

      results: [
        "Personel, müşteri ve yönetici için üç ayrı kullanıcı deneyimi",
        "Merkezi full-stack operasyon yönetim platformu",
        "Personel başvuru, profil ve onay sistemi",
        "Etkinlik keşfi ve personel başvuru akışı",
        "Müşteri tarafında personel seçimi ve kadro oluşturma",
        "Dijital teklif ve hizmet talep süreçleri",
        "Rol tabanlı admin paneli",
        "Personel, müşteri, etkinlik ve kadro yönetimi",
        "Responsive ve mobile-first kullanıcı deneyimi",
        "Progressive Web App (PWA) desteği",
        "Bildirim ve etkinlik takip altyapısı",
        "Supabase Authentication ve rol tabanlı erişim",
        "PostgreSQL veritabanı ve Row Level Security",
        "Supabase Storage entegrasyonu",
        "Hızlı talep ve yönlendirmeli WhatsApp akışları",
        "SEO uyumlu hizmet ve landing page mimarisi",
        "Google Ads dönüşüm altyapısı",
        "Meta reklam altyapısı",
        "Production ortamında çalışan gerçek iş platformu",
      ],

      faq: [
        {
          question: "Yetiş Ajans projesi yalnızca kurumsal bir web sitesi mi?",
          answer:
            "Hayır. Public web sitesi sistemin yalnızca bir bölümüdür. Proje; personel portalı, müşteri portalı, admin paneli, etkinlik ve kadro yönetimi, teklif süreçleri, PWA ve dijital pazarlama altyapısını aynı ekosistemde birleştiren full-stack bir web uygulamasıdır.",
        },
        {
          question: "Platformda farklı kullanıcı rolleri bulunuyor mu?",
          answer:
            "Evet. Personel, müşteri ve yönetici kullanıcıları için ayrı yetki seviyeleri ve kullanıcı deneyimleri bulunur.",
        },
        {
          question: "Müşteriler platform üzerinden personel seçebilir mi?",
          answer:
            "Evet. Müşteriler uygun personelleri inceleyebilir, etkinlik ihtiyaçlarına göre kadro oluşturabilir ve teklif talebi gönderebilir.",
        },
        {
          question: "Personeller etkinliklere başvurabilir mi?",
          answer:
            "Evet. Onaylı personeller uygun etkinlikleri keşfedebilir, başvuru yapabilir ve başvuru durumlarını platform üzerinden takip edebilir.",
        },
        {
          question: "Platform PWA desteğine sahip mi?",
          answer:
            "Evet. Platform Progressive Web App yaklaşımıyla geliştirilmiştir ve desteklenen mobil cihazlarda uygulama benzeri kullanım deneyimi sunar.",
        },
        {
          question: "Proje dijital reklam ve SEO için hazır mı?",
          answer:
            "Evet. Hizmet odaklı SEO mimarisinin yanı sıra Google Ads ve Meta reklam kampanyaları için dönüşüm odaklı altyapı hazırlanmıştır.",
        },
      ],

      images: [
        "/images/projects/yetis-ajans/yetis-ajans-hero.webp",
        "/images/projects/yetis-ajans/yetis-ajans-platform.webp",
        "/images/projects/yetis-ajans/yetis-ajans-personnel.webp",
        "/images/projects/yetis-ajans/yetis-ajans-customer.webp",
      ],

      coverImage: "/images/projects/yetis-ajans/yetis-ajans-cover.webp",

      liveUrl: "https://www.yetisajans.com.tr/",
      viewLiveSite: "Canlı Siteyi Görüntüle",

      technologies: [
        "Next.js 16",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Supabase Storage",
        "Row Level Security",
        "PWA",
        "Google Ads",
        "Meta Ads",
        "Vercel",
      ],

      publishedAt: "2026-10-04",
      updatedAt: "2026-10-04",
    },

    {
      id: "1015",
      slug: "filodesk-nakliye-filo-finans-yonetimi",
      title: "FiloDesk — Nakliye ve Finans Yönetim Sistemi",
      shortDescription:
        "Nakliye operasyonlarını, filo yönetimini ve finansal analizleri tek bir platformda birleştiren interaktif işletme yazılımı demosu.",

      seoTitle: "FiloDesk — Nakliye ve Filo Yönetim Yazılımı | Bravix Creative",
      seoDescription:
        "FiloDesk ile nakliye operasyonları, araç yönetimi, gelir-gider takibi, cari hesaplar, yakıt maliyetleri ve kârlılık analizlerini keşfedin.",
      keywords: [
        "nakliye yönetim yazılımı",
        "lojistik yönetim sistemi",
        "filo yönetim yazılımı",
        "nakliye takip programı",
        "gelir gider takip yazılımı",
        "işletmeye özel yazılım",
        "SaaS yazılım geliştirme",
        "FiloDesk",
        "Bravix Creative",
      ],

      client: "Bravix Creative — Şirket İçi Ürün",
      type: "web-development",
      category: "Özel İşletme Yazılımı",
      industry: "Nakliye ve Lojistik",
      serviceType: "SaaS ve İşletme Yazılımı Geliştirme",

      description:
        "FiloDesk, küçük ve orta ölçekli nakliye ve lojistik işletmeleri için Bravix Creative tarafından tasarlanan ve geliştirilen interaktif bir işletme yazılımı demosudur. Finans yönetimi, filo operasyonları, sefer takibi, yakıt giderleri, bakım ve şoför maliyetlerini merkezi bir dijital çalışma alanında birleştirir. Mersin merkezli kurgusal bir nakliye şirketi üzerinden hazırlanan demo, dağınık finansal ve operasyonel süreçlerin bütünleşik bir yönetim sistemine nasıl dönüştürülebileceğini gösterir.",

      challenge:
        "Nakliye firmalarının araç, sefer, müşteri hesapları ve operasyonel giderlerini farklı Excel dosyaları ve manuel kayıtlar üzerinden yönetmesi, gerçek maliyetlerin belirlenmesini, tahsilatların takibini ve araç bazında kârlılık analizini zorlaştırmaktadır.",

      solution:
        "Bravix Creative, finansal veriler ile operasyonel süreçleri birbirine bağlayan modüler ve responsive bir yönetim platformu geliştirdi. FiloDesk; merkezi yönetim paneli, dönemsel finansal analizler, müşteri ve tedarikçi hesapları, sefer yönetimi, araç kayıtları, yakıt ve bakım takibi, şoför giderleri ve raporlama modülleri sunmaktadır. Kullanıcılar gerçekçi demo verileri üzerinden sistemin işleyişini interaktif olarak deneyimleyebilir.",

      process:
        "Proje; operasyonel süreç analizi, veri modelleme, modüler uygulama mimarisi, responsive arayüz tasarımı ve interaktif yönetim paneli geliştirme aşamalarıyla oluşturuldu. Finansal ve operasyonel modüller birbiriyle ilişkili şekilde tasarlandı. Uygulama mimarisi gelecekteki veritabanı ve backend entegrasyonlarına uygun olarak hazırlandı.",

      adminPanel: {
        title: "Merkezi Finans ve Operasyon Yönetimi",
        content:
          "Yönetim paneli; finansal performans göstergelerini, sefer istatistiklerini, araç durumlarını, tahsil edilecek alacakları, ödenecek borçları ve gider dağılımlarını tek ekranda birleştirir. Kullanıcılar nakliye kayıtlarını, araç giderlerini, cari hesapları, bakım işlemlerini ve şoför ödemelerini merkezi bir arayüz üzerinden yönetebilir.",
      },

      results: [
        "Merkezi finans ve operasyon yönetim paneli",
        "Gerçekçi örnek verilerle interaktif yazılım demosu",
        "Gelir, gider ve net kâr takibi",
        "Müşteri ve tedarikçi cari hesap yönetimi",
        "Alacak ve borç takibi",
        "Sefer ve nakliye yönetimi",
        "Araç bazında kârlılık analizi",
        "Filo ve araç yönetimi",
        "Yakıt tüketimi ve gider takibi",
        "Bakım ve onarım yönetimi",
        "Şoför maaş, prim ve avans takibi",
        "Dinamik finansal grafikler ve raporlama",
        "Excel dışa aktarma fonksiyonu",
        "Masaüstü ve mobil uyumlu arayüz",
        "Yerel veri saklama ve demo sıfırlama",
        "Backend entegrasyonuna hazır modüler mimari",
      ],

      faq: [
        {
          question: "FiloDesk kullanıma hazır ticari bir ürün mü?",
          answer:
            "FiloDesk, Bravix Creative'in lojistik ve işletme yazılımı geliştirme kabiliyetlerini göstermek amacıyla hazırlanan interaktif bir yazılım demosudur.",
        },
        {
          question: "FiloDesk işletmeme özel geliştirilebilir mi?",
          answer:
            "Evet. Modüler mimarisi sayesinde işletmenizin operasyonel süreçlerine, raporlama ihtiyaçlarına ve iş kurallarına göre özelleştirilebilir.",
        },
        {
          question: "FiloDesk finansal takip yapabilir mi?",
          answer:
            "Evet. Gelir, gider, alacak, borç ve operasyonel kârlılık takibi sunmaktadır. Resmi muhasebe yerine işletme içi finans yönetimine odaklanmaktadır.",
        },
        {
          question: "Sistem veritabanına bağlanabilir mi?",
          answer:
            "Uygulama mimarisi proje ihtiyaçlarına göre veritabanı ve backend entegrasyonu yapılabilecek şekilde hazırlanmıştır.",
        },
        {
          question: "FiloDesk mobil cihazlarda çalışıyor mu?",
          answer:
            "Evet. Responsive arayüzü masaüstü, tablet ve mobil cihazları desteklemektedir.",
        },
        {
          question: "Yeni lojistik modülleri eklenebilir mi?",
          answer:
            "Evet. İşletmenizin ihtiyaçlarına göre yeni modüller, entegrasyonlar, kullanıcı yetkilendirmeleri ve raporlama fonksiyonları geliştirilebilir.",
        },
      ],

      coverImage: "/images/projects/filodesk/filodesk-cover.webp",

      images: [
        "/images/projects/filodesk/filodesk-dashboard.webp",
        "/images/projects/filodesk/filodesk-finance.webp",
        "/images/projects/filodesk/filodesk-reports.webp",
        "/images/projects/filodesk/filodesk-mobile.webp",
      ],

      liveUrl: "https://filodesk.vercel.app/",
      viewLiveSite: "İnteraktif Demoyu İncele",

      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Recharts",
        "Zustand",
        "React Hook Form",
        "Zod",
        "SheetJS",
        "LocalStorage",
        "Vercel",
      ],

      noindex: false,
      publishedAt: "2026-11-29",
      updatedAt: "2026-11-29",
    },
    {
  id: "1016",
  slug: "suul-premium-shopify-kore-kozmetik-magazasi",

  title: "SUUL — Premium Kore Kozmetik E-Ticaret Mağazası",

  shortDescription:
    "Güney Kore cilt bakım ve kozmetik markası için özel Shopify geliştirmeleri, dinamik ürün mimarisi ve gelişmiş alışveriş fonksiyonlarıyla hazırlanan premium e-ticaret deneyimi.",

  seoTitle:
    "SUUL — Premium Shopify Kore Kozmetik Mağazası | Bravix Creative",

  seoDescription:
    "Bravix Creative tarafından geliştirilen SUUL Kore kozmetik mağazasını keşfedin. Özel Liquid bileşenleri, dinamik metafield altyapısı, gelişmiş ürün keşfi ve mobil odaklı Shopify e-ticaret deneyimi.",

  keywords: [
    "Shopify geliştirme",
    "Shopify mağaza tasarımı",
    "Kore kozmetik e-ticaret sitesi",
    "Kore cilt bakım mağazası",
    "özel Shopify geliştirme",
    "Shopify Liquid geliştirme",
    "Shopify metafield",
    "kozmetik e-ticaret sitesi",
    "Shopify tema özelleştirme",
    "Shopify ürün sayfası tasarımı",
    "mobil e-ticaret tasarımı",
    "e-ticaret kullanıcı deneyimi",
    "SUUL",
    "Bravix Creative",
  ],

  client: "SUUL",

  type: "ecommerce-development",

  category: "Shopify E-Ticaret",

  industry: "Güzellik & Kozmetik",

  serviceType: "Gelişmiş Shopify Geliştirme ve E-Ticaret Optimizasyonu",

  description:
    "SUUL, özenle seçilmiş Güney Kore cilt bakım ve kozmetik ürünlerini müşterileriyle buluşturan premium bir e-ticaret mağazasıdır. Bravix Creative, mevcut Shopify mağazasını modern görsel tasarımı gelişmiş e-ticaret fonksiyonlarıyla birleştiren kapsamlı bir alışveriş deneyimine dönüştürdü. Proje; özel mağaza bileşenleri, yapılandırılmış ürün bilgileri, dinamik metafield altyapısı, marka odaklı ürün keşfi, kişiselleştirilebilir cilt bakım rutinleri ve mobil uyumlu alışveriş süreçlerini kapsamaktadır. Proje başarıyla tamamlanarak müşteriye teslim edilmiş olup mağaza aktif olarak ticari faaliyetlerini sürdürmektedir.",

  challenge:
    "Projenin ihtiyaçları yalnızca görsel bir yenilemenin ötesindeydi. SUUL'un genişleyen Kore kozmetik ürün kataloğunu düzenli bir şekilde sunabilen, ürün keşfini kolaylaştıran ve detaylı ürün bilgilerini anlaşılır biçimde aktarabilen güçlü bir dijital kimliğe ihtiyacı vardı. Mevcut Shopify altyapısında navigasyon, koleksiyon organizasyonu, ürün sunumu, mobil kullanıcı deneyimi ve alışveriş fonksiyonlarının geliştirilmesi gerekiyordu. Ayrıca mevcut Shopify abonelik planının teknik sınırları içerisinde işletmeye özel alışveriş çözümlerinin oluşturulması önemli bir gereksinimdi.",

  solution:
    "Bravix Creative, özel Liquid bileşenleri, responsive tasarım ve yapılandırılmış ürün metafield altyapısıyla kapsamlı bir Shopify mağaza deneyimi geliştirdi. Ana sayfa, kampanya odaklı premium Bento Grid tasarımı, öne çıkan markalar, çok satan ürünler ve editoryal ürün tanıtım alanlarıyla yeniden düzenlendi. Ürün detay sayfaları; dinamik cilt bakım bilgileri, ürün içerikleri, cilt tipi özellikleri, müşteri değerlendirmeleri ve tamamlayıcı ürün önerileriyle zenginleştirildi. Özel cilt bakım rutini oluşturma fonksiyonu, favoriler, hızlı sepete ekleme, mobil sabit satın alma alanı ve geliştirilmiş sepet paneli alışveriş deneyimine entegre edildi. Havale/EFT ödemelerine özel indirim seçeneği de mevcut Shopify altyapısına uygun şekilde sepet akışına dahil edildi.",

  process:
    "Proje, mevcut Shopify temasının, ürün kataloğunun ve alışveriş süreçlerinin detaylı incelenmesiyle başladı. SUUL'un marka kimliğine uygun yeni bir görsel tasarım yaklaşımı belirlendi. Ardından özel Liquid geliştirmeleri, ana sayfa düzenlemeleri, koleksiyon organizasyonu ve ürün kartı iyileştirmeleri gerçekleştirildi. Ürün bilgilerinin yönetimini ve katalog genelindeki tutarlılığı geliştirmek amacıyla yapılandırılmış metafield sistemi oluşturuldu. Gelişmiş alışveriş fonksiyonlarının entegrasyonunu mobil optimizasyon, ödeme akışı düzenlemeleri, mağaza testleri ve müşteriye nihai teslim süreci takip etti.",

  adminPanel: {
    title: "Yapılandırılmış Shopify Ürün ve İçerik Yönetimi",
    content:
      "Shopify yönetim paneli üzerinden ürünler, markalar, koleksiyonlar, stoklar, siparişler ve kampanya içerikleri merkezi olarak yönetilebilmektedir. Özel metafield alanları sayesinde ürün içerikleri, cilt tipleri ve cilt bakımına özgü detaylı bilgiler katalog genelinde düzenli ve tutarlı biçimde güncellenebilmektedir. Yeniden kullanılabilir tema bileşenleri ve yapılandırılabilir mağaza bölümleri, müşterinin kampanyaları, öne çıkan ürünleri ve editoryal içerikleri sürekli kod değişikliğine ihtiyaç duymadan yönetmesini sağlamaktadır.",
  },

  results: [
    "Mevcut Shopify mağazasının kapsamlı tasarım ve fonksiyon optimizasyonu",
    "Marka kimliğine uygun premium görsel tasarım",
    "Özel Shopify Liquid bileşenleri ve yeniden kullanılabilir bölümler",
    "Kampanya slider içeren premium Bento Grid ana sayfa",
    "Favoriler ve hızlı sepete ekleme özellikli gelişmiş ürün kartları",
    "Marka ve ürün odaklı navigasyon yapısı",
    "Düzenli koleksiyon organizasyonu ve ürün filtreleme deneyimi",
    "Shopify metafield tabanlı yapılandırılmış ürün mimarisi",
    "Dinamik ürün içerikleri ve cilt tipi bilgileri",
    "Açılır kapanır bilgi alanlarıyla geliştirilmiş ürün detay sayfaları",
    "Müşteri yorumları ve yıldız puanlarının ürünlerde gösterilmesi",
    "Özel cilt bakım rutini oluşturma fonksiyonu",
    "Tamamlayıcı ürün önerileri ve çapraz satış fonksiyonları",
    "Mobil odaklı responsive alışveriş deneyimi",
    "Mobil cihazlarda sabit sepete ekleme alanı",
    "Geliştirilmiş açılır sepet paneli",
    "Havale/EFT ödemelerine özel %2 indirim seçeneği",
    "Kampanya ve indirimli fiyat gösterimlerinin iyileştirilmesi",
    "Marka hikâyesi ve sosyal medya entegrasyon alanları",
    "Yönetilebilir ve yeniden kullanılabilir mağaza içerik mimarisi",
    "Responsive kontroller ve mağaza kalite testleri",
    "Başarıyla teslim edilmiş ve aktif olarak faaliyet gösteren mağaza",
  ],

  faq: [
    {
      question: "SUUL aktif bir e-ticaret projesi mi?",
      answer:
        "Evet. SUUL, geliştirme süreci tamamlanarak müşteriye teslim edilmiş ve aktif olarak Güney Kore cilt bakım ve kozmetik ürünlerinin satışını gerçekleştiren bir e-ticaret mağazasıdır.",
    },
    {
      question: "SUUL Shopify altyapısıyla mı geliştirildi?",
      answer:
        "Evet. Projede Shopify'ın mevcut e-ticaret altyapısı korunarak kapsamlı tema özelleştirmeleri, özel Liquid geliştirmeleri ve işletmeye özgü alışveriş fonksiyonları oluşturuldu.",
    },
    {
      question: "Projede özel Shopify geliştirmeleri yapıldı mı?",
      answer:
        "Evet. Mevcut temanın standart özelliklerinin ötesine geçmek amacıyla özel Liquid bileşenleri, yeniden kullanılabilir mağaza bölümleri ve gelişmiş alışveriş fonksiyonları geliştirildi.",
    },
    {
      question: "Detaylı kozmetik ürün bilgileri nasıl yönetiliyor?",
      answer:
        "Shopify metafield altyapısı kullanılarak ürün içerikleri, cilt tipleri ve ürüne özel diğer bilgiler yapılandırılmış bir sistem üzerinden yönetilmektedir.",
    },
    {
      question: "SUUL'da cilt bakım rutini oluşturma özelliği bulunuyor mu?",
      answer:
        "Evet. Müşterilerin birbirini tamamlayan cilt bakım ürünlerini seçerek kendi bakım rutinlerini oluşturabilecekleri özel bir alışveriş bileşeni bulunmaktadır.",
    },
    {
      question: "Mağazada gelişmiş ürün keşif özellikleri bulunuyor mu?",
      answer:
        "Evet. Düzenli koleksiyonlar, marka navigasyonu, ürün arama, filtreleme, ürün önerileri ve öne çıkan ürün alanları sayesinde müşteriler ihtiyaçlarına uygun ürünleri keşfedebilmektedir.",
    },
    {
      question: "Mağaza mobil alışveriş için optimize edildi mi?",
      answer:
        "Evet. Mobil kullanıcı deneyimi projenin temel önceliklerinden biridir. Ürün kartları, navigasyon, ürün detay sayfaları, sabit satın alma kontrolleri ve sepet etkileşimleri mobil cihazlara uygun şekilde düzenlenmiştir.",
    },
    {
      question: "SUUL alternatif ödeme seçeneklerini destekliyor mu?",
      answer:
        "Evet. Mevcut Shopify abonelik planının özelliklerine uygun olarak sepet alanına havale/EFT ödemelerine özel %2 indirim seçeneği entegre edilmiştir.",
    },
    {
      question: "Müşteri mağaza içeriklerini kendisi yönetebiliyor mu?",
      answer:
        "Evet. Shopify yönetim paneli, yapılandırılabilir tema bileşenleri ve metafield sistemi sayesinde müşteri ürünleri, koleksiyonları ve mağaza içeriklerini bağımsız olarak yönetebilmektedir.",
    },
  ],

  coverImage: "/images/projects/suul/suul-cover.webp",

  images: [
    "/images/projects/suul/suul-hero.webp",
    "/images/projects/suul/suul-collection.webp",
    "/images/projects/suul/suul-product.webp",
    "/images/projects/suul/suul-mobile.webp",
    "/images/projects/suul/suul-routine.webp",
    "/images/projects/suul/suul-cart.webp",
  ],

  liveUrl: "https://suul.com.tr/",
  viewLiveSite: "Canlı Mağazayı Keşfet",

  technologies: [
    "Shopify",
    "Liquid",
    "Shopify Themes",
    "Shopify Metafields",
    "Custom Sections",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Responsive Design",
    "E-Commerce UX",
    "SEO",
  ],

  noindex: false,

  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
},
  ],
  ru: [
    {
      id: "1001",
      slug: "veb-sayt-apart-otelya-i-administrativnaya-panel",

      title: "Сайт отеля с системой бронирования и админ-панелью",
      shortDescription:
        "Современный сайт апарт-отеля на React с синхронизацией Google Calendar, управлением ценами и доступностью. Заявки — мгновенно на email и WhatsApp.",

      seoTitle:
        "Сайт отеля с системой бронирования и админ-панелью | Bravix Creative",
      seoDescription:
        "Современный сайт отеля и админ-панель, разработанные для Monihomes. Профессиональное решение на React, Node.js и с интеграцией Google Calendar.",
      keywords: [
        "сайт отеля",
        "админ-панель",
        "проект react node",
        "bravix creative",
      ],

      client: "Monihomes",

      type: "web-design",
      category: "Веб-дизайн + админ-панель",
      industry: "Гостеприимство",
      serviceType: "Разработка сайта для отеля",

      description:
        "Современный одностраничный промо-сайт и индивидуальная админ-панель для владельца отеля. Проект предоставляет удобный интерфейс для гостей и позволяет владельцу легко управлять ценами на номера и доступностью.",
      challenge:
        "Клиенту нужен был профессиональный, но при этом простой сайт для продвижения отеля. Кроме того, требовалась внутренняя система для отслеживания доступности номеров через Google Calendar и эффективного сбора запросов на бронирование.",
      solution:
        "Была разработана быстрая и стильная посадочная страница на React. Админ-панель создана на Node.js/Express, MongoDB и JWT. Доступность номеров автоматически синхронизируется с Google Calendar. Гости отправляют свои данные через форму, после чего информация поступает владельцу по электронной почте и WhatsApp. Данные Google Analytics отображаются в виде дневных, недельных и годовых графиков.",
      process:
        "Проект начался с простой структуры посадочной страницы отеля, ориентированной на доверие, презентацию номеров и прямой запрос на бронирование. После определения логики контента была создана индивидуальная админ-панель для контроля доступности, обновления цен и управления бронированиями. Затем были интегрированы синхронизация с Google Calendar и аналитические панели, чтобы упростить работу владельца отеля.",
      results: [
        "Сокращение времени на управление на 60%",
        "100% заявок стали собираться через email и WhatsApp",
        "Адаптивный дизайн значительно улучшил пользовательский опыт",
      ],

      testimonial: {
        content:
          "Наш новый сайт и админ-панель сделали управление отелем намного проще. Я могу контролировать всю информацию в одном месте, а запросы гостей приходят ко мне мгновенно.",
        author: "U. Dinc, владелец",
        company: "Monihomes",
      },

      adminPanel: {
        title: "Админ-панель",
        content:
          "Индивидуальная админ-панель позволяет владельцу отеля управлять ценами, отслеживать доступность номеров и просматривать заявки на бронирование в одном интерфейсе. Синхронизация с Google Calendar помогает поддерживать актуальную доступность и снижает объем ручной работы.",
      },

      faq: [
        {
          question: "Какова была основная цель этого проекта сайта отеля?",
          answer:
            "Главная цель состояла в том, чтобы создать профессиональный сайт для продвижения отеля и одновременно дать владельцу удобный инструмент для управления доступностью номеров и запросами гостей.",
        },
        {
          question: "Была ли в проект включена админ-панель?",
          answer:
            "Да. Была разработана индивидуальная админ-панель для управления доступностью, ценами и процессами, связанными с бронированием.",
        },
        {
          question: "Какие технологии использовались в этом проекте?",
          answer:
            "Проект был реализован с использованием React, Node.js, MongoDB, Tailwind CSS и интеграции с Google Calendar API.",
        },
      ],

      images: [
        "/images/projects/monihomes_story.webp",
        "/images/projects/moniomes-2_iphones.webp",
        "/images/projects/monihomes_post.webp",
      ],
      coverImage: "/images/projects/monihomes_story.webp",
      liveUrl: "https://www.monihomes.com.tr",
      viewLiveSite: "Открыть сайт",

      technologies: [
        "React",
        "Node",
        "MongoDB",
        "Tailwind CSS",
        "Google Calendar API",
      ],

      publishedAt: "2025-01-12",
      updatedAt: "2026-03-20",
    },

    {
      id: "1002",
      slug: "veb-sayt-investiciy-v-vinodelni",

      title: "Двуязычный корпоративный сайт для инвестиционной компании",
      shortDescription:
        "Быстрый двуязычный сайт на React и i18next для компании по инвестициям в виноградники. Доверительный дизайн для местных и иностранных инвесторов.",

      seoTitle:
        "Двуязычный корпоративный сайт для инвестиционной компании | Bravix Creative",
      seoDescription:
        "Современный, быстрый и двуязычный сайт для компании по инвестициям в виноградники в Конье. Оптимизированное решение на React и i18next.",
      keywords: [
        "сайт для инвестиций в виноградники",
        "мультиязычный сайт",
        "проект react",
        "bravix creative",
      ],

      client: "Bağ Bahçe Yatırım",
      type: "web-design",
      category: "Мультиязычный веб-дизайн",
      industry: "Инвестиции / Недвижимость",
      serviceType: "Разработка мультиязычного корпоративного сайта",

      description:
        "Современный, быстрый и двуязычный промо-сайт для компании по инвестициям в виноградники в регионе Конья. Представляет услуги, инвестиционные гайды и блог-контент, при этом передавая надежный и естественный образ бренда.",
      challenge:
        "Для привлечения инвесторов был нужен быстрый, эстетичный и мультиязычный сайт. Дизайн должен был соответствовать теме природных и устойчивых инвестиций.",
      solution:
        "Была разработана адаптивная и визуально привлекательная посадочная страница на React. Использованы простой макет и натуральные оттенки. Добавлена поддержка многоязычного контента (i18n). Разделы: О нас, Инвестиционный процесс, Блог, Контакты.",
      process:
        "Структура сайта была спланирована вокруг доверия инвесторов и ясности контента. Разделы были организованы так, чтобы объяснить инвестиционную модель, представить историю бренда и направить посетителей к контакту. Поддержка нескольких языков была внедрена на раннем этапе, чтобы сайт мог одинаково хорошо работать как для местной, так и для международной аудитории.",
      results: [
        "Профессиональный дизайн повысил доверие к бренду",
        "Двуязычный интерфейс улучшил доступность для иностранных инвесторов",
        "Производительность была оптимизирована для мобильных и десктопных пользователей",
      ],

      testimonial: {
        content:
          "Наш сайт выглядит очень привлекательно и обеспечивает отличный пользовательский опыт. Общаться с инвесторами стало намного проще.",
        author: "V. Karakuş",
        company: "Bağ Bahçe Yatırım",
      },

      faq: [
        {
          question: "Почему двуязычная структура была важна для этого сайта?",
          answer:
            "Потому что компания хотела ясно представить инвестиционные возможности как местным, так и иностранным инвесторам.",
        },
        {
          question: "Какой сайт был разработан для этого бренда?",
          answer:
            "Был создан мультиязычный корпоративный промо-сайт, ориентированный на доверие, ясность и инвестиционную коммуникацию.",
        },
        {
          question: "Какие технологии использовались в проекте?",
          answer:
            "Сайт был создан с использованием React, Node, CSS3, i18next и Framer Motion.",
        },
      ],

      images: [
        "/images/projects/bagbahce_multi.webp",
        "/images/projects/bby-phone.webp",
        "/images/projects/bby-2-pages.webp",
      ],
      coverImage: "/images/projects/bagbahce_multi.webp",
      liveUrl: "https://konyalimemlak.web.app/",
      viewLiveSite: "Открыть сайт",

      technologies: ["React", "Node", "CSS3", "Framer Motion"],

      publishedAt: "2025-01-18",
      updatedAt: "2026-03-20",
    },

    {
      id: "1003",
      slug: "the-glass-hut-sayt-dlya-steklyannogo-domika",

      title: "Сайт глэмпинг-домика с бронированием и FAQ",
      shortDescription:
        "Одностраничный React-сайт для стеклянного домика в природе. Форма бронирования, FAQ, полноэкранные визуалы и плавные анимации на Framer Motion.",

      seoTitle: "Сайт глэмпинг-домика с бронированием и FAQ | Bravix Creative",
      seoDescription:
        "Одностраничный промо-сайт для стеклянного домика с погружением в природу. Удобный доступ к бронированию и информации.",
      keywords: [
        "сайт глэмпинга",
        "промо-сайт домика",
        "одностраничный сайт",
        "проект react",
      ],

      client: "Личный проект",
      type: "web-development",
      category: "Веб-разработка",
      industry: "Гостеприимство / Путешествия",
      serviceType: "Разработка промо-сайта",

      description:
        "Современный и визуально привлекательный промо-сайт для стеклянного домика, предлагающего глэмпинг с полным погружением в природу. Одностраничный дизайн включает информацию о домике, окружающей местности, форму бронирования и FAQ.",
      challenge:
        "Клиент хотел природный, простой, но при этом визуально насыщенный сайт для продвижения домика и удобного доступа к информации.",
      solution:
        "Было создано одностраничное приложение на React и размещено через Firebase Hosting. На сайте есть разделы The Hut, The Area, Booking, About Us и FAQ. Анимации и полноэкранные изображения создают спокойную и умиротворяющую атмосферу.",
      process:
        "Процесс дизайна в первую очередь был сосредоточен на атмосфере: крупные визуалы, мягкие переходы и структура контента, поддерживающая свободное знакомство с сайтом. Информационная архитектура строилась вокруг ключевых вопросов пользователя: детали проживания, окрестности, бронирование и контент, повышающий доверие.",
      results: [
        "Создан чистый и привлекательный онлайн-образ, отражающий бренд",
        "Адаптивный дизайн и понятная навигация улучшили UX",
        "Увеличилось время пребывания пользователей на сайте",
      ],

      testimonial: {
        content:
          "Наш сайт получился именно таким, как мы хотели: чистым, стильным и близким к природе. Теперь гости легко находят нужную информацию, а процесс бронирования стал понятнее.",
        author: "Концептуальный отзыв",
        company: "Внутренний обзор",
      },

      faq: [
        {
          question: "Какой опыт продвигает этот сайт?",
          answer:
            "Он продвигает спокойный отдых в формате глэмпинга и проживания в домике на природе.",
        },
        {
          question: "Был ли сайт разработан как одностраничный проект?",
          answer:
            "Да. Проект был создан как одностраничный промо-сайт с четкими разделами для деталей, бронирования и FAQ.",
        },
        {
          question: "Какие технологии использовались?",
          answer:
            "В проекте использовались React, React Router, Tailwind CSS, Framer Motion и Firebase Hosting.",
        },
      ],

      images: [
        "/images/projects/glasshut_multi.webp",
        "/images/projects/glasshut_screens__.webp",
        "/images/projects/glasshutscreens_.webp",
      ],
      coverImage: "/images/projects/glasshut_multi.webp",
      liveUrl: "https://theglasshut.web.app/",
      viewLiveSite: "Демо",

      technologies: [
        "React",
        "React Router",
        "Tailwind CSS",
        "Framer Motion",
        "Firebase Hosting",
      ],

      publishedAt: "2025-01-25",
      updatedAt: "2026-03-20",
    },

    {
      id: "1004",
      slug: "mindfulness-app-landing-page",

      title: "Лендинг mindfulness-приложения с анимацией дыхания",
      shortDescription:
        "Спокойный конверсионный лендинг ZenMind на React. Интерактивная анимация дыхания, тарифы, отзывы пользователей и мобильная адаптация с Lottie & Framer Motion.",

      seoTitle:
        "Лендинг mindfulness-приложения с анимацией дыхания | Bravix Creative",
      seoDescription:
        "Одностраничный лендинг ZenMind со спокойным дизайном, интерактивной анимацией дыхания и мобильной адаптацией.",
      keywords: [
        "mindfulness сайт",
        "ZenMind лендинг",
        "landing page",
        "проект react",
      ],

      client: "Личный проект",
      type: "web-design",
      category: "Дизайн лендинга",
      industry: "Wellness / Мобильные приложения",
      serviceType: "Дизайн посадочной страницы",

      description:
        "Одностраничный, спокойный и адаптивный сайт для продвижения мобильного приложения ZenMind. Использует мягкие цвета, типографику и взаимодействия, соответствующие теме mindfulness, чтобы создать удобный пользовательский опыт.",
      challenge:
        "Клиенту нужен был быстро загружающийся, адаптированный для мобильных устройств сайт, отражающий спокойную природу приложения. Главная сложность заключалась в том, чтобы передать состояние mindfulness через интерактивные анимации, такие как дыхание.",
      solution:
        "Была создана адаптивная посадочная страница на React и Tailwind CSS. Анимация 'Вдох / Выдох' реализована с помощью кастомных motion-компонентов. Дизайн включает промо приложения, отзывы пользователей, тарифы и CTA-кнопки. Пространство и плавные переходы создают спокойный UX.",
      process:
        "Посадочная страница была выстроена вокруг эмоциональной ясности и конверсии. Сначала были определены визуальное направление и характер взаимодействия, соответствующие теме mindfulness. Затем разделы страницы были расположены так, чтобы провести пользователя от эмоционального контакта к знакомству с приложением, изучению тарифов и призыву к действию.",
      results: [
        "Мобильная конверсия выросла на 45%",
        "UI/UX-дизайн получил высокую оценку от первых пользователей",
        "Четкий CTA увеличил число установок приложения",
      ],

      testimonial: {
        content:
          "Лендинг ощущается точно так же, как и наше приложение: спокойно, просто и вдохновляюще. Он идеально соответствует голосу нашего бренда.",
        author: "Концептуальный отзыв",
        company: "Внутренний обзор",
      },

      faq: [
        {
          question: "Какова была основная цель этого лендинга?",
          answer:
            "Цель состояла в том, чтобы продвигать приложение через спокойный визуальный язык и одновременно повысить мобильную вовлеченность и намерение скачать приложение.",
        },
        {
          question: "Как тема mindfulness была отражена в дизайне?",
          answer:
            "Через мягкие цвета, большое количество свободного пространства, плавные переходы и специальные взаимодействия, связанные с дыханием.",
        },
        {
          question: "Какие инструменты и технологии использовались?",
          answer:
            "Страница была создана с использованием React, Tailwind CSS, Framer Motion, принципов адаптивного дизайна и Lottie Animation.",
        },
      ],

      images: [
        "/images/projects/zenmind_multi.webp",
        "/images/projects/zenmind_instagram.webp",
        "/images/projects/zenmind_laptop.png",
      ],
      coverImage: "/images/projects/zenmind_multi.webp",
      liveUrl: "",
      viewLiveSite: "Демо",

      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Web Design",
        "Lottie Animation",
      ],

      publishedAt: "2025-02-02",
      updatedAt: "2026-03-20",
    },

    {
      id: "1005",
      slug: "panel-upravleniya-creator-flow",

      title: "UI/UX дашборд для авторов контента — Figma & React",
      shortDescription:
        "Современный адаптивный дашборд для управления аналитикой, доходом, задачами и контентом. Спроектирован в Figma, реализован на React с минимальной когнитивной нагрузкой.",

      seoTitle:
        "UI/UX дашборд для авторов контента — Figma & React | Bravix Creative",
      seoDescription:
        "Современный, адаптивный и эстетичный UI/UX-дашборд для авторов. Оптимизирован для управления задачами, доходом, контентом и аналитикой.",
      keywords: [
        "ui/ux dashboard",
        "creative flow",
        "интерфейс дашборда",
        "проект react",
      ],

      client: "Личный проект",
      type: "ui-ux",
      category: "Dashboard UI/UX",
      industry: "Creator Economy / SaaS",
      serviceType: "Дизайн Dashboard UI/UX",

      description:
        "Современный адаптивный интерфейс дашборда, созданный для оптимизации рабочих процессов создателей контента. Основной акцент сделан на удобстве, ясности и эстетическом балансе при управлении задачами, доходами, контентом и аналитикой.",
      challenge:
        "Целью было создать визуально привлекательный и функциональный дашборд для повседневного использования. Главная сложность состояла в балансе между визуальной ясностью и высокой плотностью данных на мобильных и десктопных устройствах.",
      solution:
        "Для вайрфреймов и high-fidelity прототипов использовался Figma. Был спроектирован интуитивный пользовательский опыт с графиками доходов, последними действиями, быстрыми операциями и навигацией. Цветовые темы и интервалы были оптимизированы для концентрации и спокойствия при длительном использовании.",
      process:
        "Процесс начался с понимания того, как создатели контента ежедневно взаимодействуют с большим объемом информации. Вайрфреймы были выстроены с приоритетом быстрого сканирования, модульных карточек и четкой иерархии. Затем визуальные доработки были направлены на то, чтобы интерфейс оставался спокойным, масштабируемым и пригодным для повторного использования в разных сценариях дашборда.",
      results: [
        "Эффективный рабочий процесс с минимальной когнитивной нагрузкой",
        "Высокоадаптивная компонентная система для масштабирования",
        "Положительные отзывы от креативных специалистов о эстетике и удобстве",
      ],

      testimonial: {
        content:
          "Этот дашборд идеально балансирует между функциональностью и визуальной ясностью. Как контент-креатор, я бы хотел пользоваться им каждый день.",
        author: "Концептуальный отзыв",
        company: "Внутренний обзор",
      },

      faq: [
        {
          question: "Для кого разработана эта концепция дашборда?",
          answer:
            "В первую очередь она создана для авторов, которым нужно управлять аналитикой, задачами, доходом и контентом в одном интерфейсе.",
        },
        {
          question: "Какая UI/UX-задача была самой сложной в этом проекте?",
          answer:
            "Самой сложной задачей было ясно представить насыщенный данными контент как на десктопе, так и на мобильных устройствах.",
        },
        {
          question: "Какие инструменты использовались в процессе дизайна?",
          answer:
            "В проекте использовались Figma, React, Tailwind CSS, методы адаптивного дизайна и принципы визуализации данных.",
        },
      ],

      images: [
        "/images/projects/dasboard_destkop.webp",
        "/images/projects/dashboard_2.webp",
        "/images/projects/dashboard_1.webp",
      ],
      coverImage: "/images/projects/dasboard_destkop.webp",
      liveUrl: "https://creator-flow-dashboard.netlify.app/",
      viewLiveSite: "Демо",

      technologies: [
        "Figma",
        "React",
        "Tailwind CSS",
        "Responsive Design",
        "Data Visualization",
      ],

      publishedAt: "2025-02-10",
      updatedAt: "2026-03-20",
    },

    {
      id: "1006",
      slug: "sayt-fastfud-restorana",

      title:
        "Сайт ресторана с онлайн-заказом и отслеживанием в реальном времени",
      shortDescription:
        "React-платформа для быстрого питания: корзина, безопасная оплата, трекинг заказов и админ-панель для персонала. Mobile-first дизайн для Quick Bite.",

      seoTitle:
        "Сайт ресторана с онлайн-заказом и отслеживанием в реальном времени | Bravix Creative",
      seoDescription:
        "Современный и интерактивный сайт быстрого питания для Quick Bite. Оптимизирован для онлайн-заказов, оплаты и отслеживания в реальном времени.",
      keywords: [
        "сайт быстрого питания",
        "онлайн заказ",
        "панель ресторана",
        "проект react",
      ],

      client: "Quick Bite",
      type: "web-application",
      category: "Веб-дизайн + E-commerce",
      industry: "Еда и напитки",
      serviceType: "Разработка сайта для ресторана",

      description:
        "Quick Bite предлагает полноценный опыт онлайн-заказа для ресторана быстрого питания. Посетители могут просматривать современное адаптивное меню, добавлять блюда в корзину, безопасно оплачивать заказы и отслеживать их в реальном времени.",
      challenge:
        "Цель заключалась в том, чтобы заменить традиционный процесс заказа полностью интегрированной системой онлайн-заказа, оплаты и отслеживания доставки для улучшения клиентского опыта и внутренней эффективности.",
      solution:
        "Была создана интерактивная платформа для заказа еды на React. Ключевые функции включают динамическую корзину, интеграцию оплаты и панель отслеживания заказов в реальном времени.",
      process:
        "Пользовательский сценарий был построен вокруг привычного пути заказа: просмотр меню, управление корзиной, оплата и отслеживание после покупки. После определения клиентского потока была добавлена легкая административная часть для обновления статусов заказов и оперативной прозрачности. Интерфейс был оптимизирован в первую очередь для мобильных устройств, поскольку многие пользователи делают заказы именно с телефона.",
      results: [
        "Безопасная онлайн-оплата и отслеживание доставки в реальном времени",
        "Повышение эффективности управления заказами благодаря админ-панели",
        "Mobile-first дизайн повысил удовлетворенность клиентов",
      ],

      testimonial: {
        content:
          "Нашим клиентам очень нравится удобство онлайн-заказа и оплаты. Функция отслеживания заказов сократила количество звонков и улучшила рабочий процесс.",
        author: "Менеджер ресторана",
        company: "Quick Bite",
      },

      adminPanel: {
        title: "Админ-панель",
        content:
          "Легкая админ-панель позволяет сотрудникам отслеживать входящие заказы, обновлять статусы ('Готовится', 'В пути', 'Доставлено') и безопасно получать доступ к данным клиентов и оплат. Это дает мгновенную видимость процесса и повышает эффективность.",
      },

      faq: [
        {
          question: "Какие функции были включены в этот сайт ресторана?",
          answer:
            "Платформа включает просмотр меню, управление корзиной, безопасную оплату и отслеживание заказа в реальном времени.",
        },
        {
          question: "Была ли административная зона для персонала ресторана?",
          answer:
            "Да. Была добавлена легкая админ-панель, чтобы сотрудники могли обновлять статусы заказов и эффективно управлять входящими заявками.",
        },
        {
          question: "Какова была основная бизнес-цель проекта?",
          answer:
            "Главная цель заключалась в улучшении клиентского опыта и внутренней эффективности за счет замены ручного процесса заказа цифровым рабочим потоком.",
        },
      ],

      images: [
        "/images/projects/quickbite.webp",
        "/images/projects/QB_menu.webp",
        "/images/projects/menu-page.webp",
      ],
      coverImage: "/images/projects/quickbite.webp",
      liveUrl: "https://quick-bite-fastfood.netlify.app/",
      viewLiveSite: "Открыть сайт",

      technologies: ["React", "Tailwind CSS", "JavaScript", "Payment API"],

      publishedAt: "2025-02-18",
      updatedAt: "2026-03-20",
    },

    {
      id: "1007",
      slug: "ta-travel-vebsayt",

      title: "Туристический сайт с админ-панелью и интеграцией рассылки",
      shortDescription:
        "Современная React-платформа для TA-Travel: направления, отзывы, управление рассылкой и Google Analytics. Реализовано на Node.js и MongoDB.",

      seoTitle:
        "Туристический сайт с админ-панелью и интеграцией рассылки | Bravix Creative",
      seoDescription:
        "Современный сайт для TA-Travel с направлениями, отзывами клиентов, функцией рассылки и оптимизированной админ-панелью.",
      keywords: [
        "туристический сайт",
        "TA-Travel",
        "проект react",
        "админ-панель",
        "рассылка",
        "Google Analytics",
      ],

      client: "TA-Travel",
      type: "web-application",
      category: "Веб-разработка + админ-панель",
      industry: "Туризм",
      serviceType: "Разработка корпоративного сайта",

      description:
        "Современный и многофункциональный промо-сайт, разработанный для TA-Travel. На сайте есть блоки с направлениями, контактные формы, отзывы клиентов, акцент на доступную стоимость и страницы с юридической информацией. Пользователи могут легко получать информацию, подписываться на рассылку и оставлять отзывы. Админ-панель позволяет управлять контентом, одобрять отзывы и отслеживать данные Google Analytics.",
      challenge:
        "Создать быстрый, удобный и визуально привлекательный сайт для клиентов TA-Travel, одновременно упростив управление отзывами, рассылками и аналитикой в админ-панели.",
      solution:
        "Было разработано современное и адаптивное веб-приложение на React и Tailwind CSS. Админ-панель позволяет модерировать отзывы, управлять рассылкой и отслеживать Google Analytics. Публикуются только одобренные отзывы, а о новых подписчиках администраторы уведомляются сразу.",
      process:
        "Информационная архитектура была спланирована вокруг туристических посадочных блоков, пользовательских отзывов, просмотра направлений и точек контакта, ориентированных на конверсию. Административная часть была организована так, чтобы упростить публикацию материалов и процессы модерации.",
      results: [
        "Посетители могут легко изучать направления и оставлять отзывы",
        "Функция рассылки усилила взаимодействие между пользователями и компанией",
        "Админ-панель упростила управление контентом и отзывами",
        "Интеграция Google Analytics позволила отслеживать производительность и поведение пользователей",
      ],

      adminPanel: {
        title: "Админ-панель",
        content:
          "Админ-панель позволяет модерировать отзывы пользователей, управлять подписками на рассылку и просматривать данные Google Analytics. Администраторы решают, какие отзывы публиковать, и эффективно управляют всеми процессами.",
      },

      testimonial: {
        content:
          "Благодаря нашему новому сайту посетители могут легко получать доступ к контенту и услугам. Управлять отзывами и рассылкой через админ-панель стало очень просто.",
        author: "Команда TA-Travel",
        company: "TA-Travel",
      },

      images: [
        "/images/projects/ta-travel_home.webp",
        "/images/projects/ta-travel_about.webp",
        "/images/projects/ta-travel_destinations.webp",
      ],
      coverImage: "/images/projects/ta-travel_home.webp",

      liveUrl: "https://www.ta-travel.ru/",
      viewLiveSite: "Открыть сайт",

      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
        "Google Analytics",
        "Email API",
      ],
      faq: [
        {
          question: "Какие функции были включены в сайт TA-Travel?",
          answer:
            "Сайт включает блоки с направлениями, контактные формы, отзывы клиентов, подписку на рассылку, страницы с юридической информацией и админ-панель для управления контентом и отзывами.",
        },
        {
          question: "Была ли для этого проекта разработана админ-панель?",
          answer:
            "Да. Была разработана индивидуальная админ-панель для управления отзывами, подписками на рассылку и данными Google Analytics.",
        },
        {
          question: "Какие технологии использовались в этом проекте?",
          answer:
            "Проект был реализован с использованием React, Tailwind CSS, Node.js, MongoDB, Firebase Hosting, i18next, Google Analytics и Email API.",
        },
      ],
    },
    {
      id: "1008",
      slug: "flora-adinda-landshaftnyy-veb-sayt",

      title: "Сайт Ландшафтной Архитектуры с Мультиязычным SEO",

      shortDescription:
        "Премиальный сайт ландшафтной архитектуры, разработанный для Flora Adında. Проект создан на Next.js с мультиязычной SEO-архитектурой, динамическим управлением портфолио, локализованными URL и визуальной подачей премиум-класса.",

      seoTitle:
        "Кейс: Сайт Ландшафтной Архитектуры Flora Adında | Bravix Creative",

      seoDescription:
        "Премиальный сайт ландшафтной архитектуры, разработанный на Next.js с мультиязычной SEO-инфраструктурой, динамическим управлением проектами и высококлассной визуальной презентацией. Кейс от Bravix Creative.",

      keywords: [
        "сайт ландшафтной архитектуры",
        "сайт ландшафтного дизайна",
        "корпоративный сайт nextjs",
        "разработка мультиязычных сайтов",
        "seo оптимизированный сайт",
        "премиальный веб-дизайн",
        "кейс корпоративного сайта",
        "bravix creative",
      ],

      client: "Flora Adında",

      type: "web-design",

      liveUrl: "https://floragroup.vercel.app/ru",
      viewLiveSite: "Открыть сайт",
      category: "Корпоративный Сайт",

      industry: "Ландшафтная Архитектура",

      serviceType: "Разработка Сайта Ландшафтной Архитектуры",

      description:
        "Flora Adında — премиальная студия ландшафтной архитектуры, специализирующаяся на частных садах, гостиничных ландшафтах, террасах на крышах и коммерческих открытых пространствах. Цель проекта заключалась в создании цифровой платформы, отражающей элегантность и философию дизайна студии, а также позволяющей эффектно демонстрировать проекты в SEO-оптимизированном и визуально привлекательном формате. Сайт был разработан с акцентом на мультиязычность, органическую видимость в поисковых системах и безупречный пользовательский опыт на всех устройствах.",

      challenge:
        "Клиенту требовался современный корпоративный сайт, способный эффективно демонстрировать проекты высокого уровня и одновременно обслуживать международную аудиторию на нескольких языках. Существующие решения для портфолио не обеспечивали достаточной масштабируемости, поддержки международного SEO и структурированной архитектуры контента. Кроме того, страницы проектов должны были хорошо индексироваться поисковыми системами, сохраняя премиальный визуальный стиль бренда.",

      solution:
        "Мы разработали полностью индивидуальный веб-сайт на основе Next.js и TypeScript. Платформа включает мультиязычную систему маршрутизации, локализованные URL-адреса, SEO-метаданные для каждого проекта, динамические страницы проектов, адаптивные галереи изображений и масштабируемую структуру контента. Каждая страница проекта была оптимизирована для поисковых систем с помощью локализованных URL, структурированного контента и специализированных SEO-настроек для турецкой, английской и русскоязычной аудитории. В результате был создан быстрый и визуально изысканный сайт, способствующий укреплению бренда и долгосрочному органическому росту.",

      process:
        "Работа над проектом началась с детального планирования контента и разработки информационной архитектуры. На первом этапе были определены пользовательские сценарии, структура страниц и мультиязычная модель контента. Затем была разработана визуальная концепция, вдохновлённая премиальными брендами в сфере ландшафтной архитектуры и редакционным стилем подачи информации. В процессе разработки особое внимание уделялось производительности, доступности, SEO и локализации. Были реализованы динамические шаблоны проектов, галереи изображений, система фильтрации категорий, управление метаданными и адаптивные интерфейсы. Финальным этапом стала оптимизация всех страниц под Core Web Vitals, мультиязычную индексацию и дальнейшее масштабирование контента.",

      results: [
        "Полностью локализованная архитектура сайта на турецком, английском и русском языках",
        "SEO-оптимизированная структура портфолио с локализованными URL",
        "Масштабируемая архитектура контента для дальнейшего развития проекта",
        "Премиальная визуальная подача, соответствующая брендам класса люкс",
        "Повышенная видимость услуг ландшафтной архитектуры в поисковых системах",
        "Адаптивный пользовательский опыт для компьютеров, планшетов и смартфонов",
        "Высокопроизводительное приложение на Next.js с отличными показателями Lighthouse",
      ],

      testimonial: {
        content:
          "Итоговый сайт идеально отражает нашу философию дизайна. Благодаря мультиязычной структуре и премиальной подаче мы можем профессионально представлять свои проекты как местным, так и международным клиентам.",
        author: "Владелец Проекта",
        company: "Flora Adında",
      },

      adminPanel: {
        title: "Архитектура Контента",
        content:
          "Для поддержки дальнейшего роста портфолио была разработана масштабируемая архитектура проектов. Каждый проект включает локализованный контент, SEO-метаданные, галереи изображений, подробную информацию о проекте и структурированные данные, оптимизированные как для пользователей, так и для поисковых систем.",
      },

      faq: [
        {
          question: "Какова была основная цель проекта сайта Flora Adında?",
          answer:
            "Главной целью было создание премиальной цифровой платформы для профессиональной презентации проектов ландшафтной архитектуры с поддержкой мультиязычного SEO и возможностью масштабирования контента в будущем.",
        },
        {
          question: "Поддерживает ли сайт международных посетителей?",
          answer:
            "Да. Платформа полностью локализована для турецкой, английской и русской аудитории, включая переведённые URL-адреса и SEO-метаданные.",
        },
        {
          question: "Как реализована SEO-оптимизация сайта?",
          answer:
            "Каждая страница и проект имеют индивидуальные SEO-метаданные, локализованные URL, оптимизированные изображения, семантическую структуру контента и архитектуру, дружественную к поисковым системам.",
        },
        {
          question: "Какие технологии использовались при разработке?",
          answer:
            "Проект был разработан с использованием Next.js, TypeScript, Tailwind CSS, next-intl и Vercel с акцентом на производительность, масштабируемость и SEO.",
        },
      ],

      images: [
        "/images/projects/flora-home.webp",
        "/images/projects/flora-projects.webp",
        "/images/projects/flora-contact.webp",
      ],

      coverImage: "/images/projects/flora-home.webp",

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "SEO Architecture",
        "Responsive Design",
      ],

      publishedAt: "2026-06-01",

      updatedAt: "2026-06-05",
    },
    {
      id: "1009",
      slug: "tsifrovaya-restorannaya-sistema-mira-bistro",
      title: "Цифровая ресторанная система Mira Bistro",
      shortDescription:
        "Премиальный многоязычный сайт ресторана с QR-меню, системой бронирования и административной панелью.",

      seoTitle: "Цифровая ресторанная система Mira Bistro | Bravix Creative",
      seoDescription:
        "Премиальный цифровой ресторанный опыт на базе Next.js и Supabase. QR-меню, система бронирования, административная панель и многоязычная структура.",
      keywords: [
        "сайт ресторана",
        "qr меню",
        "админ панель ресторана",
        "система бронирования",
        "многоязычный сайт ресторана",
        "bravix creative",
      ],

      client: "Mira Bistro",
      type: "web-design",
      category: "Цифровая ресторанная система",
      industry: "Еда и напитки",
      serviceType: "Цифровые решения для ресторанов",

      description:
        "Mira Bistro — это премиальная цифровая ресторанная система, разработанная для современных food & beverage брендов. Проект объединяет публичный сайт ресторана, многоязычное QR-меню, систему бронирования, QR-инфраструктуру для столов и административную панель.",
      challenge:
        "Цель заключалась не просто в создании ресторанного сайта. Система должна была поддерживать многоязычный опыт, позволять владельцу управлять меню, создавать QR-коды для столов и централизованно собирать заявки на бронирование.",
      solution:
        "Была разработана полноценная цифровая ресторанная система с использованием Next.js и Supabase. Публичная часть включает страницы О нас, Галерея, Меню, Контакты и Бронирование. Административная панель позволяет управлять блюдами, категориями, столами и заявками на бронирование. Для каждого стола можно генерировать брендированные QR PNG.",
      process:
        "Проект начался с разработки премиального ресторанного визуального направления и mobile-first QR-меню. После планирования публичной структуры была интегрирована Supabase для управления блюдами, категориями, столами, бронированиями и изображениями. Затем были реализованы административная панель, responsive-оптимизация, SEO и подготовка к production.",
      results: [
        "Полностью адаптивный премиальный сайт ресторана",
        "Многоязычное QR-меню с поддержкой TR, EN и RU",
        "Административная панель для управления блюдами, категориями, столами и бронированиями",
        "Система скачивания брендированных QR PNG для столов",
        "Сбор заявок на бронирование напрямую через сайт",
      ],

      testimonial: {
        content:
          "Проект превратил обычную идею ресторанного сайта в полноценную цифровую систему с QR-меню, бронированием и профессиональной административной панелью.",
        author: "Команда Bravix Creative",
        company: "Mira Bistro Demo",
      },

      adminPanel: {
        title: "Административная панель",
        content:
          "Административная панель позволяет владельцу ресторана управлять блюдами, категориями, QR-кодами столов и заявками на бронирование из одного интерфейса. Система адаптирована для мобильных устройств и ежедневного использования.",
      },

      faq: [
        {
          question: "Принимает ли QR-меню заказы?",
          answer:
            "Нет. Базовая система ориентирована только на просмотр меню и доступ по QR-коду для столов. Онлайн-заказы могут быть реализованы отдельно при необходимости.",
        },
        {
          question: "Может ли ресторан самостоятельно обновлять меню?",
          answer:
            "Да. Блюда, категории, цены, изображения и QR-данные столов обновляются через административную панель.",
        },
        {
          question: "Поддерживает ли система несколько языков?",
          answer:
            "Да. Публичный сайт и QR-меню поддерживают турецкий, английский и русский языки.",
        },
      ],

      images: [
        "/images/projects/mira-bistro.webp",
        "/images/projects/mira-bistro-admin.webp",
        "/images/projects/mira-bistro-qr.webp",
      ],
      coverImage: "/images/projects/mira-bistro.webp",
      liveUrl: "https://mira-bistro.vercel.app",
      viewLiveSite: "Открыть сайт",

      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],

      publishedAt: "2026-05-25",
      updatedAt: "2026-05-25",
    },
    {
      id: "1010",
      slug: "tsifrovaya-restorannaya-sistema-erzenler-et-sofrasi",
      title: "Erzenler Et Sofrası — Цифровая ресторанная система",
      shortDescription:
        "Мобильная ресторанная платформа с онлайн-заказами, QR-меню, мультиязычностью и административной панелью.",
      seoTitle:
        "Цифровая ресторанная система Erzenler Et Sofrası | Bravix Creative",
      seoDescription:
        "Современный ресторанный сайт для Erzenler Et Sofrası с онлайн-заказами, QR-меню, мультиязычным интерфейсом и административной панелью.",
      keywords: [
        "сайт ресторана",
        "онлайн-заказы",
        "QR меню",
        "админ панель ресторана",
        "мобильный сайт ресторана",
        "Bravix Creative",
      ],
      client: "Erzenler Et Sofrası",
      type: "web-development",
      category: "Сайт ресторана",
      industry: "Рестораны и HoReCa",
      serviceType: "Веб-дизайн и разработка",
      description:
        "Цифровая система Erzenler Et Sofrası переносит традиционный ресторанный опыт бренда в современную, быструю и удобную онлайн-среду.",
      challenge:
        "Ресторану был нужен не просто сайт-визитка, а полноценная цифровая система: удобное меню, онлайн-заказы, QR-меню для столов, быстрый контакт через WhatsApp и поддержка нескольких языков.",
      solution:
        "Мы разработали мобильную ресторанную платформу с онлайн-заказами, QR-меню, поддержкой нескольких языков, управлением способами оплаты, интеграцией WhatsApp и административной панелью для управления заказами, товарами, категориями, столами и настройками ресторана.",
      process:
        "Проект был построен вокруг реальных ресторанных процессов: просмотр меню, мобильный пользовательский опыт, оформление заказа, способы оплаты, QR-структура столов и удобство администрирования.",
      results: [
        "Мобильный ресторанный сайт",
        "Система онлайн-заказов",
        "QR-меню для столов",
        "Поддержка турецкого, английского, русского и арабского языков",
        "Админ-панель для заказов, товаров, категорий и столов",
        "WhatsApp-связь и поток бронирования",
        "SEO-ready и производительная архитектура",
      ],
      testimonial: {
        content:
          "Система сделала цифровое присутствие ресторана намного профессиональнее. Клиентам стало проще смотреть меню, делать заказы и быстро связываться с нами.",
        author: "Erzenler Et Sofrası",
        company: "Команда ресторана",
      },
      adminPanel: {
        title: "Административная панель ресторана",
        content:
          "Административная панель позволяет управлять заказами, товарами, категориями, столами, QR-меню, способами оплаты и основными настройками ресторана из одного интерфейса.",
      },
      faq: [
        {
          question: "Есть ли система онлайн-заказов?",
          answer:
            "Да. Клиенты могут просматривать меню, добавлять блюда в заказ и проходить онлайн-процесс оформления.",
        },
        {
          question: "Есть ли QR-меню?",
          answer:
            "Да. Система включает QR-меню для столов, чтобы гости могли быстро открыть меню в ресторане.",
        },
        {
          question: "Поддерживаются ли разные языки?",
          answer:
            "Да. Интерфейс поддерживает турецкий, английский, русский и арабский языки.",
        },
      ],
      images: [
        "/images/projects/erzenler/erzenler-hero.webp",
        "/images/projects/erzenler/erzenler-menu.webp",
        "/images/projects/erzenler/erzenler-admin.webp",
        "/images/projects/erzenler/erzenler-payments.webp",
      ],
      coverImage: "/images/projects/erzenler/erzenler-cover.webp",
      liveUrl: "https://erzenleretsofrasi.com.tr",
      viewLiveSite: "Посмотреть сайт",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "SEO",
        "Admin Panel",
        "QR Menu",
      ],
      publishedAt: "2026-07-04",
      updatedAt: "2026-07-04",
    },
    {
      id: "1011",
      slug: "lumea-premium-shopify-magazin-kosmetiki",

      title: "LUMEA — Премиальный Shopify-магазин уходовой косметики",

      shortDescription:
        "Премиальный e-commerce проект на Shopify с индивидуальным дизайном storefront, удобным поиском товаров, динамическим контентом и mobile-first UX.",

      seoTitle:
        "LUMEA — Премиальный Shopify-магазин косметики | Bravix Creative",

      seoDescription:
        "Премиальный Shopify e-commerce проект от Bravix Creative для LUMEA с индивидуальным дизайном, Liquid-кастомизацией, динамическими коллекциями, mobile-first UX и конверсионным покупательским сценарием.",

      keywords: [
        "разработка Shopify",
        "дизайн Shopify магазина",
        "кастомная тема Shopify",
        "Shopify Liquid разработка",
        "корейская косметика интернет-магазин",
        "интернет-магазин косметики",
        "кастомизация Shopify темы",
        "mobile-first Shopify магазин",
        "e-commerce UX дизайн",
        "Bravix Creative",
      ],

      client: "LUMEA — Демо-проект Bravix Creative",

      type: "ecommerce-development",

      category: "Shopify E-Commerce",

      industry: "Красота и уход за кожей",

      serviceType: "Дизайн и разработка Shopify",

      description:
        "LUMEA — премиальная e-commerce концепция на Shopify, созданная для бренда корейской уходовой косметики. Проект объединяет editorial визуальную подачу, storytelling вокруг продуктов, индивидуальную Shopify-разработку и UX с фокусом на конверсию, демонстрируя, как beauty-бренд может выйти за рамки стандартного шаблонного storefront.",

      challenge:
        "Целью было создать Shopify-магазин, который не воспринимается как стандартная тема. Корейская косметика требует сильной визуальной презентации, понятного поиска товаров, доверительной подачи информации и удобного мобильного shopping experience. Основной задачей стало объединение премиальной editorial эстетики, практичной e-commerce функциональности и масштабируемого управления контентом в Shopify.",

      solution:
        "Мы разработали индивидуальный Shopify storefront с продуманной визуальной системой, адаптивными макетами, кастомными Liquid-секциями, динамическими структурами контента, улучшенными карточками товаров и коллекциями, а также более удобной логикой корзины. Shopify Metaobjects были использованы для управления переиспользуемым контентом, включая skin concerns, а индивидуальные storefront-компоненты помогли создать более выразительный и ориентированный на бренд shopping experience.",

      process:
        "Проект начался с определения визуального направления бренда и архитектуры storefront. Далее были проработаны структура коллекций, презентация товаров, навигация и мобильные пользовательские сценарии. После этого мы кастомизировали Shopify-секции и компоненты с помощью Liquid, создали динамические структуры для удобного управления контентом, улучшили product cards и merchandising, а также оптимизировали корзину для снижения лишних шагов в процессе покупки.",

      results: [
        "Премиальный Shopify storefront для бренда корейской косметики",
        "Кастомные Shopify-секции, разработанные на Liquid",
        "Динамическая структура контента на основе Shopify Metaobjects",
        "Карточки товаров и коллекции, оптимизированные под поиск и выбор продукта",
        "Mobile-first адаптивный shopping experience",
        "Индивидуальные product cards и merchandising структура",
        "AJAX add-to-cart и cart drawer",
        "Переиспользуемые storefront-секции для удобного управления контентом",
        "SEO-ready структура товаров, коллекций и страниц",
        "Масштабируемая основа для расширения каталога, коллекций и бренд-контента",
      ],

      faq: [
        {
          question: "LUMEA разработан на Shopify?",
          answer:
            "Да. LUMEA был разработан как полноценный Shopify e-commerce проект с индивидуальным дизайном storefront, кастомизацией темы, Liquid-разработкой, динамическим контентом и специальными shopping interactions.",
        },
        {
          question: "LUMEA основан на стандартной теме Shopify?",
          answer:
            "Shopify используется как базовая e-commerce платформа, однако storefront был существенно кастомизирован. Макеты, секции, презентация товаров, структура контента и пользовательский опыт были адаптированы под бренд LUMEA.",
        },
        {
          question:
            "В проекте использовалась кастомная разработка на Shopify Liquid?",
          answer:
            "Да. Были разработаны индивидуальные Liquid-секции и переиспользуемые storefront-компоненты для создания макетов и функциональности, соответствующих визуальному стилю LUMEA.",
        },
        {
          question: "В магазине используются Shopify Metaobjects?",
          answer:
            "Да. Shopify Metaobjects применялись для создания структурированного и переиспользуемого динамического контента, включая блоки, связанные с потребностями кожи и merchandising.",
        },
        {
          question: "Storefront оптимизирован для мобильных устройств?",
          answer:
            "Да. Проект создавался с mobile-first подходом, включая адаптивные макеты, навигацию, product cards, просмотр каталога и взаимодействие с корзиной.",
        },
        {
          question: "В проекте реализована индивидуальная корзина?",
          answer:
            "Да. Storefront включает AJAX add-to-cart и cart drawer, что позволяет пользователю оставаться внутри shopping flow без лишних переходов между страницами.",
        },
      ],

      images: [
        "/images/projects/lumea/lumea-hero.webp",
        "/images/projects/lumea/lumea-homepage.webp",
        "/images/projects/lumea/lumea-products.webp",
        "/images/projects/lumea/lumea-mobile.webp",
      ],

      coverImage: "/images/projects/lumea/lumea-cover.webp",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Shopify Metaobjects",
        "AJAX Cart",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-11",

      updatedAt: "2026-08-20",
    },
    {
      id: "1012",
      slug: "lumbia-shopify-fashion-store",

      title: "LUMBIA — Редизайн Shopify-магазина моды",

      shortDescription:
        "Редизайн Shopify-магазина с премиальным storefront, индивидуальными секциями, улучшенной презентацией товаров и адаптивным покупательским опытом.",

      seoTitle: "LUMBIA — Редизайн Shopify-магазина | Bravix Creative",

      seoDescription:
        "Редизайн и оптимизация Shopify-магазина LUMBIA: кастомные Liquid-секции, премиальные карточки товаров, улучшенные коллекции, адаптивный UX и подготовка storefront к запуску.",

      keywords: [
        "разработка Shopify",
        "редизайн Shopify магазина",
        "Shopify магазин одежды",
        "кастомизация темы Shopify",
        "разработка Shopify Liquid",
        "интернет-магазин моды",
        "дизайн карточки товара Shopify",
        "дизайн коллекций Shopify",
        "мобильный Shopify магазин",
        "Bravix Creative",
      ],

      client: "LUMBIA",

      type: "ecommerce-development",

      category: "Shopify E-Commerce",

      industry: "Мода и аксессуары",

      serviceType: "Редизайн и разработка Shopify",

      description:
        "LUMBIA — интернет-магазин в сфере моды и аксессуаров, обновлённый в рамках комплексного редизайна Shopify. Основной задачей проекта было превратить существующий storefront в более премиальный, последовательный и ориентированный на конверсию покупательский опыт на мобильных и десктопных устройствах.",

      challenge:
        "Существующий Shopify-магазин уже имел необходимую e-commerce инфраструктуру, однако storefront нуждался в более сильной визуальной идентичности, улучшенной презентации товаров, корректном адаптивном поведении и более последовательном пользовательском пути. Цель заключалась в повышении общего качества магазина без ненужной перестройки существующей Shopify-инфраструктуры.",

      solution:
        "Мы переработали и кастомизировали существующий Shopify storefront, создав новое визуальное направление, индивидуальные Liquid-секции, улучшенный hero-блок, обновлённые карточки товаров, более продуманные коллекции и премиальный интерфейс страницы товара. Также были улучшены адаптивность, презентация изображений и цен, а дополнительные брендовые секции помогли создать более целостный пользовательский опыт.",

      process:
        "Работа началась с анализа существующего Shopify-магазина и структуры темы. Вместо полной перестройки e-commerce платформы мы определили области, которые сильнее всего влияли на визуальное качество и shopping UX. После этого были разработаны индивидуальные секции для ключевых частей storefront, улучшены коллекции и страницы товаров, проведена адаптация под мобильные устройства, интегрирован контент и выполнено финальное тестирование перед запуском.",

      results: [
        "Комплексное визуальное обновление существующего Shopify storefront",
        "Индивидуальные Shopify-секции, разработанные на Liquid",
        "Обновлённая главная страница и премиальный hero-блок",
        "Улучшенные карточки товаров и презентация коллекций",
        "Премиальный интерфейс страницы товара",
        "Более понятная иерархия цен, скидок и информации о товаре",
        "Адаптивная оптимизация для мобильных и десктопных устройств",
        "Улучшенная презентация изображений и визуальная целостность",
        "Индивидуальные FAQ и брендовые storefront-секции",
        "Обновлённый footer и newsletter",
        "Интеграция страницы «О нас»",
        "Финальное QA и подготовка storefront к запуску",
      ],

      faq: [
        {
          question: "LUMBIA работает на Shopify?",
          answer:
            "Да. LUMBIA работает на Shopify. В рамках проекта существующая e-commerce инфраструктура была сохранена, а storefront переработан и кастомизирован.",
        },
        {
          question: "Существующая тема Shopify была кастомизирована?",
          answer:
            "Да. Существующая тема использовалась как основа, при этом ключевые части storefront были переработаны и расширены с помощью индивидуальных Liquid-секций и макетов.",
        },
        {
          question: "Проект включал индивидуальную Shopify-разработку?",
          answer:
            "Да. Для областей, где стандартная структура темы не обеспечивала необходимой гибкости дизайна, были разработаны индивидуальные Shopify-секции и компоненты на Liquid.",
        },
        {
          question: "Страницы товаров и коллекций были переработаны?",
          answer:
            "Да. Карточки товаров, коллекции, иерархия цен, изображения и страницы товаров были улучшены для создания более чистого и премиального покупательского опыта.",
        },
        {
          question: "Магазин оптимизирован для мобильных устройств?",
          answer:
            "Да. Мобильное отображение было проработано для главной страницы, коллекций, страниц товаров, навигации, изображений и других ключевых элементов storefront.",
        },
        {
          question: "Магазин LUMBIA был подготовлен к запуску?",
          answer:
            "Да. Финальный этап включал проверку адаптивности, визуальной целостности, storefront QA и необходимые доработки для подготовки магазина к работе с клиентами.",
        },
      ],

      images: [
        "/images/projects/lumbia/lumbia-hero.webp",
        "/images/projects/lumbia/lumbia-homepage.webp",
        "/images/projects/lumbia/lumbia-collection.webp",
        "/images/projects/lumbia/lumbia-product.webp",
        "/images/projects/lumbia/lumbia-mobile.webp",
      ],

      coverImage: "/images/projects/lumbia/lumbia-cover.webp",

      liveUrl: "https://lumbia.com.tr/",
      viewLiveSite: "Открыть сайт",

      technologies: [
        "Shopify",
        "Liquid",
        "Shopify Themes",
        "Custom Sections",
        "Responsive Design",
        "E-Commerce UX",
        "SEO",
      ],

      publishedAt: "2026-08-20",

      updatedAt: "2026-08-20",
    },
    {
      id: "1013",
      slug: "bravix-resource-vault",

      title: "Bravix Resource Vault — Full-Stack Платформа Ресурсов",

      shortDescription:
        "Full-stack платформа для поиска и сохранения цифровых ресурсов с авторизацией, пользовательскими предложениями, фильтрацией по категориям и ролевым управлением.",

      seoTitle:
        "Bravix Resource Vault — Full-Stack Веб-приложение | Bravix Creative",

      seoDescription:
        "Full-stack платформа на Next.js, TypeScript и Supabase с авторизацией, сохранением ресурсов, пользовательскими предложениями, фильтрацией, защищёнными маршрутами и административной модерацией.",

      keywords: [
        "full-stack веб-приложение",
        "разработка Next.js",
        "разработка Supabase",
        "платформа цифровых ресурсов",
        "каталог ресурсов",
        "система авторизации",
        "панель администратора",
        "ролевое управление доступом",
        "разработка веб-приложений",
        "Bravix Creative",
      ],

      client: "Bravix Creative",

      type: "web-development",

      category: "Веб-приложение",

      industry: "Цифровые продукты и ресурсы",

      serviceType: "Full-Stack Разработка Веб-приложений",

      description:
        "Bravix Resource Vault — это full-stack платформа для поиска цифровых ресурсов, которая позволяет пользователям находить, организовывать, сохранять и предлагать новые полезные инструменты и ресурсы в едином интерфейсе. Платформа объединяет современный адаптивный интерфейс с авторизацией, персональными функциями, системой отправки ресурсов и административной модерацией.",

      challenge:
        "Задача заключалась в создании не просто статического каталога ресурсов. Платформа должна была поддерживать поиск и категоризацию контента, пользовательские аккаунты, персональные сохранённые ресурсы, защищённые действия, пользовательские предложения и процесс их модерации. При этом интерфейс должен был оставаться быстрым, понятным и удобным для навигации.",

      solution:
        "Мы спроектировали и разработали адаптивное full-stack веб-приложение на Next.js, TypeScript, Tailwind CSS и Supabase. Платформа включает авторизацию по электронной почте и паролю, защищённые маршруты, персональные сохранённые ресурсы, фильтрацию по категориям, отправку новых ресурсов, ролевой доступ администратора и административную панель для проверки пользовательских предложений. Политики Supabase Row Level Security используются для ограничения доступа к данным и защиты пользовательских операций.",

      process:
        "Проект был построен вокруг трёх основных сценариев: поиск ресурсов, действия авторизованных пользователей и административная модерация. Сначала была разработана структура контента и категорий, после чего создан адаптивный интерфейс и система поиска. Затем были интегрированы Supabase Authentication и база данных, добавлены защищённые маршруты, сохранение ресурсов, процесс отправки новых материалов, ролевая авторизация, политики RLS и административная панель. На заключительном этапе приложение было подготовлено к production и развернуто на Vercel.",

      results: [
        "Адаптивная full-stack платформа для поиска ресурсов",
        "Авторизация по электронной почте и паролю через Supabase",
        "Защищённые маршруты для авторизованных пользователей",
        "Персональные сохранённые ресурсы и закладки",
        "Поиск и фильтрация ресурсов по категориям",
        "Система отправки ресурсов зарегистрированными пользователями",
        "Ролевой доступ администратора",
        "Административная панель для модерации ресурсов",
        "Одобрение, отклонение и удаление материалов",
        "Управление администраторами",
        "База данных Supabase и политики Row Level Security",
        "Production-развёртывание на Vercel",
      ],

      adminPanel: {
        title: "Модерация Ресурсов и Панель Администратора",
        content:
          "Административная панель предоставляет ролевой доступ для проверки ресурсов, отправленных пользователями, их одобрения, отклонения или удаления, а также управления администраторами. Supabase Authentication и политики Row Level Security помогают защитить административные операции и пользовательские данные.",
      },

      faq: [
        {
          question: "Есть ли в Bravix Resource Vault система авторизации?",
          answer:
            "Да. Пользователи могут создавать аккаунты, входить и выходить из системы, а также получать доступ к защищённым функциям через Supabase Authentication.",
        },
        {
          question: "Могут ли пользователи сохранять ресурсы?",
          answer:
            "Да. Авторизованные пользователи могут сохранять ресурсы в своём аккаунте и получать доступ к персональной коллекции сохранённых материалов.",
        },
        {
          question: "Могут ли пользователи предлагать новые ресурсы?",
          answer:
            "Да. Зарегистрированные пользователи могут отправлять новые ресурсы через защищённую форму для последующей проверки администраторами.",
        },
        {
          question: "Есть ли на платформе панель администратора?",
          answer:
            "Да. Администраторы с соответствующей ролью могут проверять пользовательские предложения, одобрять, отклонять или удалять их через отдельную административную панель.",
        },
        {
          question: "Как защищены пользовательские и административные данные?",
          answer:
            "Авторизация, права доступа, работа с базой данных и пользовательские операции управляются через Supabase с использованием Row Level Security и ролевого контроля доступа.",
        },
        {
          question: "Доступно ли приложение онлайн?",
          answer:
            "Да. Bravix Resource Vault развернут на Vercel и доступен как полноценное production веб-приложение.",
        },
      ],

      images: [
        "/images/projects/resource-vault/resource-vault-hero.webp",
        "/images/projects/resource-vault/resource-vault-homepage.webp",
        "/images/projects/resource-vault/resource-vault-resources.webp",
        "/images/projects/resource-vault/resource-vault-auth.webp",
        "/images/projects/resource-vault/resource-vault-admin.webp",
      ],

      coverImage: "/images/projects/resource-vault/resource-vault-cover.webp",

      viewLiveSite: "Открыть сайт",

      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Row Level Security",
        "Admin Dashboard",
        "Vercel",
      ],

      publishedAt: "2026-09-11",

      updatedAt: "2026-09-11",
    },
    {
      id: "1014",
      slug: "yetis-ajans-event-workforce-platform",

      title: "Yetiş Ajans — Платформа Управления Персоналом и Операциями",

      shortDescription:
        "Full-stack платформа для управления event-персоналом, клиентами и операциями агентства с PWA, управлением мероприятиями, заявками, коммерческими предложениями и инфраструктурой цифрового маркетинга.",

      seoTitle:
        "Yetiş Ajans — Платформа Управления Персоналом и Операциями | Bravix Creative",

      seoDescription:
        "Full-stack платформа Yetiş Ajans на Next.js и Supabase: кабинет персонала, клиентский портал, административная панель, управление мероприятиями, PWA, SEO и рекламная инфраструктура.",

      keywords: [
        "система управления персоналом",
        "event платформа",
        "управление мероприятиями",
        "личный кабинет персонала",
        "клиентский портал",
        "панель администратора",
        "PWA разработка",
        "Next.js приложение",
        "Supabase приложение",
        "ролевая система доступа",
        "операционная платформа",
        "разработка веб-приложений",
        "Bravix Creative",
      ],

      client: "Yetiş Ajans",

      type: "web-development",

      category: "Индивидуальное Веб-приложение",

      industry: "Мероприятия, Персонал и Операции",

      serviceType: "Full-Stack Веб-приложение и Операционная Платформа",

      description:
        "Проект для Yetiş Ajans выходит далеко за рамки обычного корпоративного сайта. Это full-stack операционная платформа, объединяющая event-персонал, корпоративных клиентов и руководство агентства в единой цифровой экосистеме. Публичный сайт, кабинет персонала, клиентский портал и централизованная административная панель работают как части одной системы. Платформа цифровизирует ключевые процессы агентства — от заявок персонала и управления мероприятиями до формирования команд, запросов услуг и коммерческих предложений — и одновременно поддерживает развитие бизнеса благодаря PWA, SEO, Google Ads и инфраструктуре Meta Ads.",

      challenge:
        "Yetiş Ajans требовался не просто новый сайт. В операционной модели участвуют три разные группы пользователей: персонал, клиенты и администрация агентства. Необходимо было управлять заявками и профилями сотрудников, подбирать подходящий персонал для мероприятий, позволить клиентам формировать команды и запрашивать предложения, а администрации — контролировать весь процесс из единой системы. Одновременно платформа должна была стать эффективным каналом привлечения новых клиентов и персонала.",

      solution:
        "Bravix Creative разработала централизованную ролевую платформу на Next.js и Supabase. Персонал может создавать и управлять профилями, указывать профессиональные данные, находить мероприятия и подавать заявки. Клиенты могут просматривать подходящих специалистов, формировать команды для мероприятий и отправлять запросы на коммерческие предложения. Администраторы централизованно управляют персоналом, клиентами, мероприятиями, заявками, командами, запросами услуг и предложениями. Операционная система объединена с адаптивным публичным сайтом, PWA, уведомлениями, SEO-архитектурой и инфраструктурой отслеживания рекламных конверсий.",

      process:
        "Работа началась с моделирования реальных бизнес-процессов и определения ролей пользователей. Для персонала, клиентов и администраторов были разработаны отдельные пользовательские сценарии и уровни доступа. Затем была создана архитектура данных и безопасности на базе Supabase Authentication, PostgreSQL, Storage и Row Level Security. После реализации заявок персонала, мероприятий, формирования клиентских команд, запросов услуг и коммерческих предложений к платформе были подключены публичный сайт и сервисные страницы. На заключительном этапе были реализованы PWA, уведомления, SEO-инфраструктура и основы для отслеживания конверсий Google Ads и Meta перед запуском production-версии.",

      platformArchitecture: {
        title: "Одна Платформа — Три Пользовательских Сценария",
        content:
          "Платформа объединяет потребности персонала, клиентов и администраторов в рамках единой архитектуры приложения и данных. Каждая роль получает доступ только к разрешённым функциям и информации, а администрация централизованно контролирует всю операционную деятельность.",
      },

      personnelPortal: {
        title: "Кабинет Персонала",
        content:
          "Сотрудники могут подать заявку на регистрацию, пройти процесс подтверждения, управлять своим профилем и профессиональной информацией, находить доступные мероприятия и подавать заявки на подходящие проекты. Статус заявок отслеживается непосредственно через платформу.",
      },

      customerPortal: {
        title: "Клиентский Портал",
        content:
          "Корпоративные клиенты могут создавать требования для мероприятий, просматривать подходящий персонал по профилям и компетенциям, формировать команды и отправлять запросы на коммерческие предложения. Выбор персонала, продолжительности и услуг переводит процесс подготовки предложения в структурированный цифровой формат.",
      },

      adminPanel: {
        title: "Централизованное Управление Операциями",
        content:
          "Административная панель обеспечивает централизованное управление заявками персонала, профилями сотрудников, клиентами, мероприятиями, командами, запросами услуг, коммерческими предложениями и уведомлениями. Ролевой доступ и политики безопасности Supabase защищают административные операции, а адаптивный интерфейс позволяет управлять процессами с разных устройств.",
      },

      pwaExperience: {
        title: "PWA и Мобильный Опыт",
        content:
          "Платформа использует подход Progressive Web App и обеспечивает на мобильных устройствах опыт, близкий к нативному приложению. Пользователи могут добавить платформу на главный экран поддерживаемых устройств и быстрее получать доступ к мероприятиям и рабочим процессам.",
      },

      growthInfrastructure: {
        title: "SEO и Инфраструктура Цифрового Роста",
        content:
          "Платформа создавалась не только для управления операциями, но и для привлечения клиентов и персонала. Сервисные landing pages, техническое SEO, sitemap и robots объединены с инфраструктурой конверсий для Google Ads и Meta. Формы, телефонные обращения и взаимодействия через WhatsApp рассматриваются как ключевые действия в стратегии цифрового привлечения.",
      },

      results: [
        "Три отдельных интерфейса для персонала, клиентов и администраторов",
        "Централизованная full-stack платформа управления операциями",
        "Система заявок, профилей и подтверждения персонала",
        "Поиск мероприятий и подача заявок",
        "Выбор персонала и формирование команд клиентами",
        "Цифровые процессы запросов услуг и коммерческих предложений",
        "Ролевая административная панель",
        "Управление персоналом, клиентами, мероприятиями и командами",
        "Адаптивный mobile-first интерфейс",
        "Поддержка Progressive Web App (PWA)",
        "Инфраструктура уведомлений и отслеживания мероприятий",
        "Supabase Authentication и ролевая система доступа",
        "PostgreSQL и Row Level Security",
        "Интеграция Supabase Storage",
        "Быстрые заявки и управляемые WhatsApp-сценарии",
        "SEO-оптимизированная архитектура сервисных страниц",
        "Инфраструктура конверсий Google Ads",
        "Инфраструктура Meta Ads",
        "Production-платформа для реальных бизнес-операций",
      ],

      faq: [
        {
          question: "Yetiş Ajans — это только корпоративный сайт?",
          answer:
            "Нет. Публичный сайт является только одним уровнем проекта. Решение объединяет кабинет персонала, клиентский портал, административную панель, управление мероприятиями и командами, процессы коммерческих предложений, PWA и инфраструктуру цифрового маркетинга.",
        },
        {
          question: "Поддерживает ли платформа разные роли пользователей?",
          answer:
            "Да. Для персонала, клиентов и администраторов предусмотрены отдельные уровни доступа и пользовательские сценарии.",
        },
        {
          question: "Могут ли клиенты выбирать персонал через платформу?",
          answer:
            "Да. Клиенты могут просматривать подходящий персонал, формировать команды в соответствии с требованиями мероприятия и отправлять запросы на коммерческие предложения.",
        },
        {
          question: "Может ли персонал подавать заявки на мероприятия?",
          answer:
            "Да. Подтверждённые сотрудники могут находить подходящие мероприятия, подавать заявки и отслеживать их статус непосредственно через платформу.",
        },
        {
          question: "Поддерживает ли платформа PWA?",
          answer:
            "Да. Платформа разработана с использованием подхода Progressive Web App и обеспечивает опыт, близкий к приложению, на поддерживаемых мобильных устройствах.",
        },
        {
          question: "Подготовлен ли проект для SEO и цифровой рекламы?",
          answer:
            "Да. Помимо SEO-архитектуры сервисных страниц, проект включает инфраструктуру для отслеживания конверсий и проведения кампаний Google Ads и Meta.",
        },
      ],

      images: [
        "/images/projects/yetis-ajans/yetis-ajans-hero.webp",
        "/images/projects/yetis-ajans/yetis-ajans-platform.webp",
        "/images/projects/yetis-ajans/yetis-ajans-personnel.webp",
        "/images/projects/yetis-ajans/yetis-ajans-customer.webp",
      ],

      coverImage: "/images/projects/yetis-ajans/yetis-ajans-cover.webp",

      liveUrl: "https://www.yetisajans.com.tr/",
      viewLiveSite: "Открыть сайт",

      technologies: [
        "Next.js 16",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Supabase Auth",
        "PostgreSQL",
        "Supabase Storage",
        "Row Level Security",
        "PWA",
        "Google Ads",
        "Meta Ads",
        "Vercel",
      ],

      publishedAt: "2026-10-04",
      updatedAt: "2026-10-04",
    },

    {
      id: "1015",
      slug: "filodesk-upravlenie-logistikoy-i-finansami",
      title: "FiloDesk — Система управления транспортом и финансами",
      shortDescription:
        "Интерактивная демонстрационная платформа, объединяющая управление автопарком, транспортными операциями и финансовой аналитикой.",

      seoTitle:
        "FiloDesk — Система управления транспортом и логистикой | Bravix Creative",
      seoDescription:
        "Интерактивная демонстрация FiloDesk: управление автопарком, рейсами, доходами, расходами, топливом и рентабельностью транспортных операций.",
      keywords: [
        "система управления транспортом",
        "управление автопарком",
        "автоматизация логистики",
        "учёт доходов и расходов",
        "управление транспортной компанией",
        "разработка бизнес-приложений",
        "разработка SaaS",
        "FiloDesk",
        "Bravix Creative",
      ],

      client: "Bravix Creative — Собственный продукт",
      type: "web-development",
      category: "Индивидуальное бизнес-ПО",
      industry: "Транспорт и логистика",
      serviceType: "Разработка SaaS и бизнес-приложений",

      description:
        "FiloDesk — интерактивная демонстрационная система, разработанная Bravix Creative для малого и среднего бизнеса в сфере транспорта и логистики. Платформа объединяет финансовый учёт, управление автопарком, рейсами, топливными расходами, техническим обслуживанием и выплатами водителям в едином цифровом пространстве. На примере вымышленной транспортной компании из Мерсина демонстрируется возможность комплексной автоматизации финансовых и операционных процессов.",

      challenge:
        "Транспортные компании часто ведут учёт автомобилей, рейсов, взаиморасчётов с клиентами и операционных расходов в отдельных таблицах и документах. Такой подход затрудняет контроль фактических затрат, задолженности и рентабельности каждого автомобиля.",

      solution:
        "Bravix Creative разработала адаптивную модульную платформу, объединяющую финансовые показатели и операционные процессы. FiloDesk включает аналитическую панель, управление взаиморасчётами, рейсами, автопарком, топливными расходами, техническим обслуживанием, выплатами водителям и отчётностью. Интерактивная демонстрация позволяет ознакомиться с функциональностью системы на реалистичных тестовых данных.",

      process:
        "Разработка включала анализ операционных процессов, моделирование данных, проектирование модульной архитектуры, создание адаптивного интерфейса и интерактивной аналитической панели. Финансовые и операционные модули взаимосвязаны, а архитектура приложения подготовлена к дальнейшей интеграции с серверной частью и базой данных.",

      adminPanel: {
        title: "Централизованное управление транспортом и финансами",
        content:
          "Единая панель управления объединяет финансовые показатели, статистику рейсов, состояние автопарка, дебиторскую и кредиторскую задолженность, а также структуру расходов. Пользователи могут управлять транспортными операциями, взаиморасчётами, обслуживанием автомобилей и выплатами водителям через единый интерфейс.",
      },

      results: [
        "Единая панель финансового и операционного управления",
        "Интерактивная демонстрация с реалистичными тестовыми данными",
        "Контроль доходов, расходов и чистой прибыли",
        "Управление взаиморасчётами с клиентами и поставщиками",
        "Контроль дебиторской и кредиторской задолженности",
        "Управление рейсами и перевозками",
        "Анализ рентабельности отдельных автомобилей",
        "Управление автопарком",
        "Учёт топлива и топливных расходов",
        "Управление техническим обслуживанием и ремонтом",
        "Учёт зарплат, премий и авансов водителей",
        "Динамические графики и финансовая отчётность",
        "Экспорт данных в Excel",
        "Адаптивный интерфейс для компьютеров и мобильных устройств",
        "Локальное хранение и сброс демонстрационных данных",
        "Модульная архитектура для дальнейшей интеграции",
      ],

      faq: [
        {
          question: "Является ли FiloDesk готовым коммерческим продуктом?",
          answer:
            "FiloDesk — интерактивная демонстрационная система, созданная Bravix Creative для представления возможностей разработки индивидуального программного обеспечения.",
        },
        {
          question: "Можно ли адаптировать FiloDesk под нашу компанию?",
          answer:
            "Да. Модульная архитектура позволяет адаптировать систему под операционные процессы, бизнес-правила и требования конкретной компании.",
        },
        {
          question: "Поддерживает ли система финансовый учёт?",
          answer:
            "Да. Система включает учёт доходов, расходов, задолженности и операционной рентабельности. Она предназначена для внутреннего управленческого учёта, а не для официального бухгалтерского учёта.",
        },
        {
          question: "Можно ли подключить систему к базе данных?",
          answer:
            "Архитектура приложения подготовлена к дальнейшей интеграции с базой данных и серверной инфраструктурой.",
        },
        {
          question: "Работает ли FiloDesk на мобильных устройствах?",
          answer:
            "Да. Адаптивный интерфейс поддерживает компьютеры, планшеты и смартфоны.",
        },
        {
          question: "Можно ли разработать дополнительные модули?",
          answer:
            "Да. Дополнительные модули, интеграции, права доступа и отчёты могут быть разработаны с учётом потребностей бизнеса.",
        },
      ],

      coverImage: "/images/projects/filodesk/filodesk-cover.webp",

      images: [
        "/images/projects/filodesk/filodesk-dashboard.webp",
        "/images/projects/filodesk/filodesk-finance.webp",
        "/images/projects/filodesk/filodesk-reports.webp",
        "/images/projects/filodesk/filodesk-mobile.webp",
      ],

      liveUrl: "https://filodesk.vercel.app/",
      viewLiveSite: "Открыть интерактивную демоверсию",

      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Recharts",
        "Zustand",
        "React Hook Form",
        "Zod",
        "SheetJS",
        "LocalStorage",
        "Vercel",
      ],

      noindex: false,
      publishedAt: "2026-11-29",
      updatedAt: "2026-11-29",
    },
    {
  id: "1016",
  slug: "suul-premium-shopify-magazin-koreyskoy-kosmetiki",

  title: "SUUL — Премиальный интернет-магазин корейской косметики",

  shortDescription:
    "Премиальный интернет-магазин корейской косметики на платформе Shopify с индивидуальной разработкой интерфейса, динамической структурой товаров и расширенными функциями электронной коммерции.",

  seoTitle:
    "SUUL — Интернет-магазин корейской косметики на Shopify | Bravix Creative",

  seoDescription:
    "Интернет-магазин корейской косметики SUUL от Bravix Creative: индивидуальная разработка Shopify, кастомные Liquid-компоненты, динамические метаполя и современный мобильный шопинг.",

  keywords: [
    "разработка Shopify",
    "интернет-магазин корейской косметики",
    "создание интернет-магазина косметики",
    "индивидуальная разработка Shopify",
    "Shopify Liquid",
    "Shopify Metafields",
    "кастомизация темы Shopify",
    "дизайн интернет-магазина",
    "разработка карточек товаров Shopify",
    "мобильная версия интернет-магазина",
    "UX электронной коммерции",
    "корейская косметика",
    "SUUL",
    "Bravix Creative",
  ],

  client: "SUUL",

  type: "ecommerce-development",

  category: "Электронная коммерция Shopify",

  industry: "Красота и косметика",

  serviceType: "Индивидуальная разработка Shopify и оптимизация электронной коммерции",

  description:
    "SUUL — премиальный интернет-магазин, специализирующийся на тщательно отобранных средствах корейской косметики и ухода за кожей. Bravix Creative преобразовала существующий магазин на платформе Shopify в современное цифровое пространство, объединяющее выразительный визуальный дизайн и расширенные возможности электронной коммерции. Проект включает индивидуальные компоненты витрины, структурированную информацию о товарах, динамические метаполя, удобную навигацию по брендам, формирование персональных программ ухода за кожей и адаптивный процесс покупок на компьютерах и мобильных устройствах. Проект успешно завершён и передан заказчику. Интернет-магазин активно функционирует и осуществляет коммерческую деятельность.",

  challenge:
    "Задачи проекта выходили далеко за рамки визуального редизайна. SUUL требовалась целостная цифровая идентичность, способная представить широкий ассортимент корейской косметики, упростить поиск подходящих товаров и обеспечить удобный доступ к подробной информации о продукции. Существующая структура Shopify нуждалась в улучшении навигации, организации коллекций, представления товаров, мобильного интерфейса и покупательских сценариев. Дополнительной задачей стала разработка индивидуальных коммерческих функций с учётом возможностей и ограничений действующего тарифного плана Shopify.",

  solution:
    "Bravix Creative разработала комплексную витрину Shopify с использованием индивидуальных Liquid-компонентов, адаптивных интерфейсов и структурированных метаполей товаров. Главная страница была переработана на основе премиальной Bento Grid-композиции с рекламными кампаниями, популярными брендами, бестселлерами и редакционными презентациями продукции. Страницы товаров дополнены динамической информацией об уходе за кожей, составе продукции, типах кожи, отзывами покупателей и рекомендациями сопутствующих товаров. В магазин интегрированы конструктор программ ухода за кожей, избранное, быстрое добавление товаров в корзину, фиксированные мобильные элементы покупки и усовершенствованная выдвижная корзина. Также реализован отдельный вариант оплаты банковским переводом со специальной скидкой.",

  process:
    "Работа над проектом началась с анализа существующей темы Shopify, товарного каталога и пользовательских сценариев покупки. После формирования нового визуального направления, соответствующего идентичности SUUL, были разработаны индивидуальные Liquid-компоненты, переработана главная страница, организованы коллекции и улучшены карточки товаров. Для повышения качества и согласованности товарной информации внедрена структурированная система метаполей. Далее были интегрированы расширенные функции покупок, выполнена мобильная оптимизация, доработаны платёжные сценарии, проведено тестирование и осуществлена окончательная передача проекта заказчику.",

  adminPanel: {
    title: "Структурированное управление товарами и контентом Shopify",
    content:
      "Административная панель Shopify обеспечивает централизованное управление товарами, брендами, коллекциями, складскими остатками, заказами и рекламными материалами. Индивидуальные метаполя позволяют поддерживать единообразную структуру информации о составе продукции, типах кожи и других характеристиках косметических средств. Повторно используемые компоненты темы и настраиваемые разделы витрины дают заказчику возможность самостоятельно управлять рекламными кампаниями, рекомендуемыми товарами и редакционным контентом без постоянного изменения программного кода.",
  },

  results: [
    "Комплексный редизайн и функциональная оптимизация магазина Shopify",
    "Премиальная визуальная идентичность в соответствии с брендом",
    "Индивидуальные Liquid-компоненты и повторно используемые разделы",
    "Главная страница в стиле Bento Grid с рекламным слайдером",
    "Усовершенствованные карточки товаров с избранным и быстрым добавлением в корзину",
    "Удобная навигация по брендам и товарам",
    "Структурированные коллекции и фильтрация товаров",
    "Организация товарной информации с помощью Shopify Metafields",
    "Динамическое отображение состава продукции и типов кожи",
    "Расширенные страницы товаров с раскрывающимися информационными блоками",
    "Отображение отзывов и рейтингов покупателей",
    "Индивидуальный конструктор программ ухода за кожей",
    "Рекомендации сопутствующих товаров и перекрёстные продажи",
    "Адаптивный интерфейс с приоритетом мобильных устройств",
    "Фиксированная мобильная кнопка добавления в корзину",
    "Усовершенствованная выдвижная корзина",
    "Оплата банковским переводом со специальной скидкой 2%",
    "Улучшенное отображение акций и скидочных цен",
    "Разделы истории бренда и интеграции социальных сетей",
    "Управляемая и повторно используемая архитектура контента",
    "Проверка адаптивности и качества работы интернет-магазина",
    "Успешная передача заказчику и активная коммерческая эксплуатация",
  ],

  faq: [
    {
      question: "Является ли SUUL действующим коммерческим проектом?",
      answer:
        "Да. SUUL — завершённый и переданный заказчику интернет-магазин, который активно функционирует и осуществляет продажу корейской косметики и средств ухода за кожей.",
    },
    {
      question: "На какой платформе разработан интернет-магазин SUUL?",
      answer:
        "Магазин работает на платформе Shopify. В рамках проекта выполнена комплексная кастомизация темы, индивидуальная Liquid-разработка и интеграция дополнительных коммерческих функций.",
    },
    {
      question: "Включал ли проект индивидуальную разработку Shopify?",
      answer:
        "Да. Были разработаны кастомные Liquid-компоненты, повторно используемые разделы и дополнительные функции покупок, расширяющие стандартные возможности существующей темы.",
    },
    {
      question: "Как осуществляется управление подробной информацией о товарах?",
      answer:
        "Для структурированного управления составом продукции, типами кожи и другими характеристиками товаров используется система метаполей Shopify.",
    },
    {
      question: "Есть ли в магазине конструктор программ ухода за кожей?",
      answer:
        "Да. В магазине реализован индивидуальный компонент, позволяющий покупателям выбирать взаимодополняющие косметические средства и формировать собственную программу ухода за кожей.",
    },
    {
      question: "Поддерживает ли магазин расширенные возможности поиска товаров?",
      answer:
        "Да. Покупателям доступны структурированные коллекции, навигация по брендам, поиск, фильтрация, рекомендации и тематические подборки продукции.",
    },
    {
      question: "Оптимизирован ли интернет-магазин для мобильных устройств?",
      answer:
        "Да. Мобильный пользовательский опыт является одним из ключевых направлений проекта. Карточки товаров, навигация, страницы продукции, элементы покупки и корзина адаптированы для мобильных устройств.",
    },
    {
      question: "Поддерживает ли SUUL альтернативные способы оплаты?",
      answer:
        "Да. С учётом возможностей действующего тарифного плана Shopify в корзину интегрирован отдельный вариант оплаты банковским переводом со скидкой 2%.",
    },
    {
      question: "Может ли заказчик самостоятельно управлять контентом магазина?",
      answer:
        "Да. Административная панель Shopify, настраиваемые компоненты темы и структурированные метаполя позволяют заказчику самостоятельно управлять товарами, коллекциями и контентом витрины.",
    },
  ],

  coverImage: "/images/projects/suul/suul-cover.webp",

  images: [
    "/images/projects/suul/suul-hero.webp",
    "/images/projects/suul/suul-collection.webp",
    "/images/projects/suul/suul-product.webp",
    "/images/projects/suul/suul-mobile.webp",
    "/images/projects/suul/suul-routine.webp",
    "/images/projects/suul/suul-cart.webp",
  ],

  liveUrl: "https://suul.com.tr/",
  viewLiveSite: "Посетить интернет-магазин",

  technologies: [
    "Shopify",
    "Liquid",
    "Shopify Themes",
    "Shopify Metafields",
    "Custom Sections",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Responsive Design",
    "E-Commerce UX",
    "SEO",
  ],

  noindex: false,

  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
},
  ],
};

export function getProjectById(
  id: string,
  locale: string,
): Project | undefined {
  const projects = portfolioData[locale] || portfolioData["en"];
  return projects.find((project) => project.id === id);
}

export function getAllProjects(): Project[] {
  const projectsMap = new Map<string, Project>();
  Object.keys(portfolioData).forEach((locale) => {
    portfolioData[locale].forEach((project) => {
      if (!projectsMap.has(project.id)) {
        projectsMap.set(project.id, project);
      }
    });
  });
  return Array.from(projectsMap.values());
}
