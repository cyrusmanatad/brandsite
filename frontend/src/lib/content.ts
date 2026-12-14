export const email = "cyrusmanatad227@gmail.com";
export const tagline = "Websites and business systems";

export const services = [
  {
    number: "01",
    slug: "website",
    title: "A website people can find and use",
    short: "Business websites",
    description:
      "Customers can see what you offer, where to find you, and how to reach you, from their phone or computer.",
    items: [
      "Service pages, menus, and product information",
      "Mobile-friendly layouts and inquiry forms",
      "Location, opening hours, and contact details",
      "Launch support and optional maintenance",
    ],
    audience: "Suits caterers, shops, and local service businesses.",
    summary:
      "Service pages or menus, mobile-friendly inquiry forms, location and opening hours, and launch support.",
    action: "Talk about a website",
  },
  {
    number: "02",
    slug: "application",
    title: "A system for the work behind the counter",
    short: "Custom business applications",
    description:
      "Sales, stock, orders, or bookings kept in one place, set up around the way your team already works.",
    items: [
      "Inventory and stock movement tracking",
      "Sales recording and owner dashboards",
      "Order, booking, and balance tracking",
      "Staff access and connections to tools you already use",
    ],
    audience: "Suits store owners, vendors, and growing teams.",
    summary:
      "Stock tracking, sales recording, owner dashboards, order and booking balances, and staff access.",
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
    description:
      "A pipeline for content creators to find, pitch, onboard, and keep brand partners.",
    detail:
      "WeavDash is a SaaS product I am building with a partner and is currently in development. I lead the full-stack development. Creators track each brand lead across a pipeline board, with next-action reminders, activity history, outreach templates, and onboarding requests that brands complete themselves.",
    capabilities: [
      "Leads pipeline with stage changes",
      "Reminders and activity history",
      "Brand onboarding requests",
    ],
    stack: "Laravel · Vue · TypeScript · PostgreSQL",
    url: "",
  },
  {
    slug: "gynepro",
    name: "GynePro",
    type: "Professional project",
    image: "/images/gynepro-desktop.jpg",
    mobileImage: "/images/gynepro-mobile.jpg",
    description:
      "A corporate brand website presenting GynePro products and brand information.",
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
      "A corporate website showcasing pH Care products and brand content.",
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
      "A corporate brand website presenting Lactezin product and brand information.",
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
      "A corporate website bringing Fortima products and brand content together.",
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
      "A back office bringing vendor management, products, orders, and performance tracking into one application.",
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
      "A live trade blotter with order filtering, volume summaries, and amend or cancel actions.",
    detail:
      "A personal project demonstrating live data updates, searchable records, and operational controls. Similar interface patterns can support sales dashboards and order management tools.",
    capabilities: [
      "Live updates over WebSockets",
      "Search and status filters",
      "Order actions and summaries",
    ],
    stack: "React · NestJS · MySQL",
    url: "https://trading-app.cyrusmanatad.com/",
  },
];

export const steps = [
  {
    title: "Understand your business",
    text: "First, I’ll ask how things work today: your tools, your daily tasks, and the problem you want to solve.",
  },
  {
    title: "Agree on a clear scope",
    text: "Then I’ll send a written proposal with what’s included, a timeline, and the cost, before any work starts.",
  },
  {
    title: "Build and review together",
    text: "As I build, you’ll see the work at regular checkpoints and tell me what to change.",
  },
  {
    title: "Launch and hand over",
    text: "We test everything, launch it, and I walk you through how to use it.",
  },
];

export const faqs = [
  {
    question: "Do I need to know what technology to use?",
    answer:
      "No. Start with what you want to improve. I will recommend a practical approach based on your business, existing tools, and budget.",
  },
  {
    question: "Can you work with my existing website or system?",
    answer:
      "Yes. We can discuss improvements, maintenance, or integrations. I will first review what you have to understand what is possible.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "The price depends on the pages, features, integrations, and support you need. After an initial discussion, I will provide a written scope and quote. Hosting and other recurring costs will be explained separately.",
  },
  {
    question: "What happens after launch?",
    answer:
      "The proposal will define the included handover and support. Ongoing maintenance and additional features can be arranged separately.",
  },
  {
    question: "Do you build inventory systems for stores?",
    answer:
      "Yes. We start by understanding how you receive stock, record sales, handle returns, and check totals. Features such as units, customer credit, or multiple locations are scoped around your actual workflow.",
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
    title: "Make it easy for customers to find you and get in touch.",
    look: "How customers currently hear about you, what they usually ask before buying or booking, and what information they struggle to find.",
    build:
      "A mobile-friendly website with your services or menu, location and opening hours, and a simple way to send an inquiry.",
    service: "website",
    message:
      "Customers can’t easily find us online. I’d like to talk about a website.",
  },
  {
    id: "inquiries",
    label: "Inquiries come in through too many places",
    kind: "A website, possibly with a simple inquiry system",
    title: "Bring customer questions into one place you can check.",
    look: "Where inquiries arrive today (calls, chat, social media, walk-ins) and what details you always need to ask for.",
    build:
      "An inquiry form that asks for the right details up front, and if it helps, a simple list where you can see and follow up on each request.",
    service: "website",
    message:
      "Inquiries come in through too many places. I’d like one place to see and answer them.",
  },
  {
    id: "stock",
    label: "Stock is hard to keep track of",
    kind: "A business application",
    title: "Know what you have, what came in, and what went out.",
    look: "How stock arrives, how you count it, what units you sell in, and how returns or spoilage are handled today.",
    build:
      "A simple inventory system for recording deliveries and stock movement, with a clear view of what’s running low.",
    service: "application",
    message:
      "Stock is hard to keep track of. I’d like to talk about an inventory system.",
  },
  {
    id: "sales",
    label: "Sales are recorded in different places",
    kind: "A business application",
    title: "Record sales one way, and see the totals without adding them up.",
    look: "How sales are recorded now, who records them, and which totals you check at the end of the day or month.",
    build:
      "A sales recording tool your staff can use, with an owner view that shows the totals you care about.",
    service: "application",
    message:
      "Our sales are recorded in different places. I’d like to bring them together.",
  },
  {
    id: "orders",
    label: "Orders or bookings get missed",
    kind: "A business application",
    title: "See every order or booking, its date, and what’s still unpaid.",
    look: "How orders or bookings come in, what you need to prepare for each one, and how deposits and balances are tracked.",
    build:
      "An order or booking tracker with dates, status, and balances, so nothing depends on memory or a scattered chat thread.",
    service: "application",
    message:
      "Orders or bookings sometimes get missed. I’d like a better way to track them.",
  },
  {
    id: "unsure",
    label: "I’m not sure yet",
    kind: "A conversation first",
    title:
      "Tell me what a normal week looks like, and we’ll work it out together.",
    look: "What takes the most time, what tends to go wrong, and what you’d change first if you could.",
    build:
      "That depends on what we find. It might be a website, a small application, an improvement to something you already use, or nothing new at all.",
    service: "unsure",
    message: "I’m not sure yet what I need. I’d like your advice.",
  },
];
