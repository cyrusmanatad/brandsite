export const email = "cyrusmanatad227@gmail.com";
export const profiles = {
  github: "https://github.com/cyrusmanatad",
  linkedin: "https://www.linkedin.com/in/camanatad/",
};
export const tagline = "Websites & business systems";

export const services = [
  {
    number: "01",
    slug: "website",
    title: "Business websites",
    short: "Business websites",
    description:
      "Give customers a clear place to learn about your business, explore what you offer, and get in touch.",
    items: [
      "Service pages, product catalogues, and menus",
      "Mobile-friendly layouts",
      "Inquiry and contact forms",
      "Business information and location details",
      "Launch support and optional maintenance",
    ],
    audience: "Suits caterers, shops, and local service businesses.",
    summary:
      "Service pages, catalogues or menus, mobile-friendly forms, location details, launch support, and optional maintenance.",
    action: "Talk about a website",
  },
  {
    number: "02",
    slug: "application",
    title: "Custom business applications",
    short: "Custom business applications",
    description:
      "Manage the records and day-to-day processes your business depends on through an application built around your workflow.",
    items: [
      "Inventory and stock movements",
      "Sales records and operational reports",
      "Orders, bookings, and customer balances",
      "Dashboards and staff access",
      "API and third-party integrations",
    ],
    audience: "Suits store owners, vendors, and growing teams.",
    summary:
      "Inventory, sales reports, orders, bookings, balances, dashboards, staff access, and integrations.",
    action: "Talk about an application",
  },
] as const;

export type Project = {
  slug: string;
  name: string;
  type: "Professional project" | "Personal project" | "Co-built product";
  image: string;
  /* A phone-width capture of the live site, shown beside the desktop view. */
  mobileImage?: string;
  description: string;
  detail: string;
  capabilities: string[];
  stack: string;
  url: string;
};

export const projects: Project[] = [
  {
    slug: "weavdash",
    name: "WeavDash",
    type: "Co-built product",
    image: "/images/weavdash-pipeline.jpg",
    mobileImage: "/images/weavdash-mobile.jpg",
    description:
      "A creator partnership application for managing brand leads, follow-ups, outreach, and onboarding.",
    detail:
      "WeavDash is a SaaS product I am building with a partner and is currently in development. I lead the full-stack development. Creators track each brand lead across a pipeline board, with next-action reminders, activity history, outreach templates, and onboarding requests that brands complete themselves.",
    capabilities: [
      "Leads pipeline with stage changes",
      "Reminders and activity history",
      "Brand onboarding requests",
    ],
    stack: "Laravel · Vue · TypeScript · Inertia · PostgreSQL",
    url: "",
  },
  {
    slug: "gynepro",
    name: "GynePro",
    type: "Professional project",
    image: "/images/gynepro-desktop.jpg",
    mobileImage: "/images/gynepro-mobile.jpg",
    description:
      "A corporate website combining product information, educational resources, and shopping links.",
    detail:
      "The official GynePro website is part of my professional web development portfolio. It brings product and brand information into a public-facing website built with PHP and CodeIgniter.",
    capabilities: [
      "Corporate brand presentation",
      "Product information",
      "Public-facing website development",
    ],
    stack: "PHP · CodeIgniter 3 · MySQL",
    url: "https://gynepro.com.ph/",
  },
  {
    slug: "phcare",
    name: "pH Care",
    type: "Professional project",
    image: "/images/phcare-desktop.jpg",
    mobileImage: "/images/phcare-mobile.jpg",
    description:
      "A corporate brand website with organised product categories, detailed product pages, and educational articles.",
    detail:
      "The official pH Care website is part of my professional web development portfolio. This project demonstrates my experience with corporate brand websites using PHP, CodeIgniter, MySQL, and frontend tools.",
    capabilities: [
      "Corporate brand presentation",
      "Product and brand content",
      "PHP and CodeIgniter development",
    ],
    stack: "PHP · CodeIgniter 3 · MySQL",
    url: "https://phcare.com.ph/",
  },
  {
    slug: "lactezin",
    name: "Lactezin",
    type: "Professional project",
    image: "/images/lactezin-desktop.jpg",
    mobileImage: "/images/lactezin-mobile.jpg",
    description:
      "A product information website with educational content, newsletter registration, and inquiry forms.",
    detail:
      "The official Lactezin website is part of my professional web development portfolio. It demonstrates public-facing brand website development with PHP, CodeIgniter, MySQL, and Bootstrap.",
    capabilities: [
      "Corporate brand presentation",
      "Product information",
      "PHP and Bootstrap development",
    ],
    stack: "PHP · CodeIgniter 3 · MySQL",
    url: "https://lactezin.com/",
  },
  {
    slug: "fortima",
    name: "Fortima",
    type: "Professional project",
    image: "/images/fortima-desktop.jpg",
    mobileImage: "/images/fortima-mobile.jpg",
    description:
      "A corporate website presenting product information, ingredients, FAQs, and retailer links.",
    detail:
      "The official Fortima website is part of my professional web development portfolio. It demonstrates my experience building corporate brand websites with PHP, CodeIgniter, MySQL, and modern frontend foundations.",
    capabilities: [
      "Corporate brand presentation",
      "Product and brand content",
      "PHP and CodeIgniter development",
    ],
    stack: "PHP · CodeIgniter 3 · MySQL",
    url: "https://fortima.com.ph/",
  },
  {
    slug: "vendor-platform",
    name: "E-commerce operations platform",
    type: "Personal project",
    image: "/images/vendor-platform.png",
    description:
      "A personal business application for managing vendors, products, orders, and operational reports.",
    detail:
      "This personal project explores how a team can manage day-to-day commerce operations from a central back office. It is an example of the kind of operational application I can build for a business.",
    capabilities: [
      "Vendor and product administration",
      "Order processing",
      "Performance reporting",
    ],
    stack: "Vue · Laravel · PostgreSQL",
    url: "https://bentador.cyrusmanatad.com/",
  },
  {
    slug: "trading-app",
    name: "Real-time trading dashboard",
    type: "Personal project",
    image: "/images/trading-app.png",
    description:
      "A personal application demonstrating real-time data updates, search, filtering, and order management controls.",
    detail:
      "A personal project demonstrating live data updates, searchable records, and operational controls. Similar interface patterns can support sales dashboards and order management tools.",
    capabilities: [
      "Live updates over WebSockets",
      "Search and status filters",
      "Order actions and summaries",
    ],
    stack: "React · NestJS · MySQL · WebSockets",
    url: "https://trading-app.cyrusmanatad.com/",
  },
];

export const steps = [
  {
    title: "Understand your needs",
    text: "We discuss your goals, current workflow, and what you’d like to improve.",
  },
  {
    title: "Agree on a clear scope",
    text: "If the project is a good fit, I’ll prepare a written proposal covering deliverables, estimated timeline, and cost.",
  },
  {
    title: "Build and review together",
    text: "I’ll share progress at agreed checkpoints so you can review the work and provide feedback.",
  },
  {
    title: "Launch and hand over",
    text: "We’ll complete the agreed checks, prepare for launch, and walk through how to use your website or application.",
  },
];

export const nextSteps = [
  "I’ll review your message and ask any questions needed to understand the work.",
  "If the project is a good fit, we’ll discuss possible solutions and priorities.",
  "I’ll prepare a written proposal covering the agreed work, estimated timeline, and cost.",
];

export const faqs = [
  {
    question: "How much does a website or application cost?",
    answer:
      "The cost depends on the features, complexity, integrations, and support your project requires. If the project is a good fit, I’ll prepare a written proposal with an estimated timeline and cost. Hosting and other recurring expenses will be explained separately.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "A business website and a custom application can have very different timelines. Once I understand your requirements, I’ll outline an estimated schedule, key milestones, and what I’ll need from you to keep the project moving.",
  },
  {
    question: "What do I need to prepare before contacting you?",
    answer:
      "A short description of your business, what you want to build or improve, and any examples you have in mind is enough to start. If you already have a budget or target date, you can include those too.",
  },
  {
    question: "Can you improve my existing website or application?",
    answer:
      "I can review your current system and discuss possible improvements, bug fixes, integrations, or new features. What I can take on will depend on its technology, condition, and available access.",
  },
  {
    question: "Do I need to choose the technology?",
    answer:
      "No. Tell me what you need the website or application to do. I’ll recommend a suitable approach and explain the costs, benefits, and trade-offs in plain language.",
  },
  {
    question: "Can you build an inventory or sales system for my store?",
    answer:
      "Yes. We’ll start by discussing how you receive stock, record sales, handle returns, and review balances. From there, we can agree on the features that fit your daily operations.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Your proposal will describe the agreed handover and any included support. If you need ongoing maintenance, improvements, or additional features, we can discuss those separately.",
  },
];

export type ServiceValue = "website" | "application" | "maintenance" | "unsure";

/* Homepage problem picker. Approaches, not promises. */
export const problems: {
  id: string;
  label: string;
  kind: string;
  title: string;
  look: string;
  build: string;
  service: ServiceValue;
  message: string;
}[] = [
  {
    id: "find",
    label: "Customers can’t easily find us online",
    kind: "A business website",
    title: "Give customers a place to learn about your business.",
    look: "How customers hear about you, what they usually ask, and what information they need before buying or booking.",
    build:
      "A mobile-friendly website with your products or services, location, opening hours, and an inquiry form.",
    service: "website",
    message:
      "I’d like to discuss a website that helps customers learn about my business and contact me.",
  },
  {
    id: "inquiries",
    label: "Inquiries come in through too many places",
    kind: "A website, possibly with a simple inquiry system",
    title: "Give customer inquiries a clearer starting point.",
    look: "Where inquiries arrive today, what details you need from customers, and how you currently follow up.",
    build:
      "A website inquiry form with a simple dashboard for reviewing submissions. We can also explore connecting other channels where integrations are available.",
    service: "website",
    message:
      "I’d like to explore a better way to manage customer inquiries and follow-ups.",
  },
  {
    id: "stock",
    label: "Stock is hard to keep track of",
    kind: "A business application",
    title: "Track stock coming in and going out.",
    look: "How you receive, count, and sell stock, including different units, returns, and spoilage.",
    build:
      "An inventory application for recording stock movements, reviewing quantities, and identifying items running low.",
    service: "application",
    message:
      "I’d like to discuss an inventory system for tracking stock movements and quantities.",
  },
  {
    id: "sales",
    label: "Sales are recorded in different places",
    kind: "A business application",
    title: "Bring your sales records together.",
    look: "How sales are recorded, who enters them, and which figures you review daily or monthly.",
    build:
      "A sales recording application with transaction history, daily summaries, and reports based on the records your team enters.",
    service: "application",
    message:
      "I’d like to explore a better way to record sales and review reports.",
  },
  {
    id: "orders",
    label: "Orders or bookings get missed",
    kind: "A business application",
    title: "Keep orders, bookings, and payments organised.",
    look: "How requests arrive, how you confirm bookings, and how you manage dates, deposits, and outstanding balances.",
    build:
      "An order or booking tracker with scheduled dates, payment records, status updates, and follow-up reminders.",
    service: "application",
    message:
      "I’d like to discuss a system for managing orders, bookings, and payments.",
  },
  {
    id: "unsure",
    label: "I’m not sure yet",
    kind: "A conversation first",
    title: "Let’s start with a conversation.",
    look: "What takes up your time, where difficulties come up, and what you’d like to improve.",
    build:
      "Depending on your needs, we could explore a website, a small application, improvements to an existing tool, or a simpler solution that requires no new software.",
    service: "unsure",
    message:
      "I’m not sure what solution I need yet. I’d like to discuss how my business works and what could be improved.",
  },
];
