export type ProjectStory = {
  category: string;
  headline: string;
  summary: string;
  context: string;
  role: string;
  delivery: string;
  focus: string[];
  sections: { title: string; text: string }[];
  relevance: string;
};

// Homepage featured items: the co-built SaaS product and the personal app.
export const featuredProjectSlugs = ["weavdash", "vendor-platform"];

function corporateStory(
  headline: string,
  summary: string,
  focus: string[],
  experience: string,
  relevance: string,
): ProjectStory {
  return {
    category: "Corporate brand website",
    headline,
    summary,
    context: "Professional work delivered through an employer",
    role: "Frontend & backend development",
    delivery: "Through an employer",
    focus,
    sections: [
      {
        title: "My contribution",
        text: "I built both the frontend and backend of this website as part of my professional work through an employer.",
      },
      { title: "The website experience", text: experience },
      {
        title: "Development foundation",
        text: "Built with PHP, CodeIgniter 3, and MySQL.",
      },
    ],
    relevance,
  };
}

export const projectStories: Partial<Record<string, ProjectStory>> = {
  weavdash: {
    category: "SaaS product",
    headline: "A pipeline for creator–brand partnerships.",
    summary:
      "WeavDash is a SaaS product in development for content creators managing brand partnerships. It brings lead tracking, outreach, follow-ups, and brand onboarding into a shared workflow.",
    context: "Co-built product, in development",
    role: "Full-stack development lead",
    delivery: "Built with a partner",
    focus: ["Leads pipeline", "Reminders and history", "Brand onboarding"],
    sections: [
      {
        title: "My contribution",
        text: "I’m building WeavDash with a partner and lead its full-stack development, covering the application interface, backend functionality, and database implementation.",
      },
      {
        title: "What the application does",
        text: "Creators can organise brand leads by stage, record activity, schedule reminders, prepare outreach messages using templates, and send onboarding requests to brand partners.",
      },
      {
        title: "Development foundation",
        text: "WeavDash is built with Laravel, Vue, TypeScript, Inertia, and PostgreSQL. PostgreSQL row-level security is used to separate workspace data at the database level.",
      },
    ],
    relevance:
      "A similar approach could help a business track catering inquiries, bookings, or wholesale orders through clear stages, with reminders for upcoming tasks and follow-ups.",
  },
  gynepro: corporateStory(
    "Product information and educational resources in one brand website.",
    "GynePro brings product information, educational articles, FAQs, and shopping links together for visitors.",
    ["Product information", "Educational articles", "Shopping links"],
    "Visitors can explore the product range, read answers to common questions, and follow links to retailers.",
    "A service business could pair each service with answers to common questions and a way to request a quote.",
  ),
  phcare: corporateStory(
    "A website for exploring a product range.",
    "The pH Care website organises washes, wipes, and sprays into categories with individual product pages.",
    ["Product categories", "Product details", "Educational articles"],
    "Visitors can browse a category, check ingredients and available sizes, and read related educational articles.",
    "A shop could group products by use and show available sizes or variants on each product page.",
  ),
  lactezin: corporateStory(
    "Product information supported by educational content.",
    "Lactezin combines product details with an article library, frequently asked questions, newsletter registration, and inquiry forms.",
    ["Product education", "Article library", "Newsletter registration"],
    "Visitors can explore the Pimple Care Tips library, sign up for the newsletter, send a question, or follow a retailer link.",
    "A caterer could publish event-planning guides alongside menu packages and invite visitors to request a quotation.",
  ),
  fortima: corporateStory(
    "Product information, ingredients, and where to buy.",
    "Fortima presents product details, ingredients, available pack sizes, educational information, common questions, and retailer links.",
    ["Product information", "Frequently asked questions", "Retailer links"],
    "Visitors can check pack sizes and ingredients, browse articles in the Women’s Hub, and find retailers that sell the product.",
    "A local retailer could show pack sizes and point customers to a nearby branch or online shop.",
  ),
  "vendor-platform": {
    category: "Business application",
    headline: "A back office for e-commerce operations.",
    summary:
      "A personal application that brings vendor management, product records, order processing, and reporting into a central back office.",
    context: "Personal application project",
    role: "Application development",
    delivery: "Personal project",
    focus: ["Vendors & products", "Order processing", "Performance reporting"],
    sections: [
      {
        title: "What the application does",
        text: "The application connects related operational records so users can manage products, review orders, and monitor activity from a shared interface.",
      },
      {
        title: "My contribution",
        text: "I developed this personal project to explore how administrative and operational workflows can be organised within a business application.",
      },
      {
        title: "Development foundation",
        text: "Built with Vue, Laravel, and PostgreSQL.",
      },
    ],
    relevance:
      "A similar application could help a retailer or vendor manage product records, customer orders, and sales reporting around its existing processes.",
  },
  "trading-app": {
    category: "Trading dashboard",
    headline: "A dashboard for reviewing real-time trading activity.",
    summary:
      "A personal application for displaying trade records, monitoring live updates, filtering orders, and reviewing volume summaries.",
    context: "Personal application project",
    role: "Application development",
    delivery: "Personal project",
    focus: [
      "Real-time updates",
      "Search and status filters",
      "Volume summaries and order controls",
    ],
    sections: [
      {
        title: "What the application does",
        text: "The dashboard presents changing records through a searchable interface with status filters, volume summaries, and controls for amending or cancelling orders.",
      },
      {
        title: "My contribution",
        text: "I developed this project to explore real-time application behaviour, interactive data tables, and interfaces that respond to changing records.",
      },
      {
        title: "Development foundation",
        text: "Built with React, NestJS, MySQL, and WebSockets to support real-time updates.",
      },
    ],
    relevance:
      "Similar real-time interfaces could support order monitoring, sales dashboards, delivery tracking, or other workflows where teams need to see changing information.",
  },
};
