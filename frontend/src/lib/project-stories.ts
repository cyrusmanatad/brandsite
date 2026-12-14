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

export const projectStories: Partial<Record<string, ProjectStory>> = {
  weavdash: {
    category: "SaaS product",
    headline: "A pipeline for creators’ brand partnerships.",
    summary:
      "WeavDash helps content creators find, pitch, onboard, and keep brand partners. Each lead moves across a pipeline board, with next-action reminders, activity history, outreach templates, and onboarding requests that brands fill in themselves.",
    context: "Co-built product, in development",
    role: "Full-stack development lead",
    delivery: "Built with a partner",
    focus: ["Leads pipeline", "Reminders and history", "Brand onboarding"],
    sections: [
      {
        title: "My contribution",
        text: "I am building WeavDash with a partner and lead its full-stack development. The product is in development and is not yet publicly launched, so there is no live link.",
      },
      {
        title: "What the product does",
        text: "Creators keep their brand leads on a pipeline board and move each one through stages such as pitched, negotiating, and onboarded. Next-action reminders and activity history keep follow-ups from slipping, outreach templates help with first messages, and brands complete onboarding requests themselves.",
      },
      {
        title: "The development foundation",
        text: "WeavDash uses Laravel with Vue, TypeScript, and Inertia, backed by PostgreSQL. Each workspace’s data is kept separate at the database level with PostgreSQL row-level security.",
      },
    ],
    relevance:
      "The same idea works for a local business: catering inquiries, bookings, or wholesale orders moving through clear stages, with reminders so nothing is forgotten.",
  },
  gynepro: {
    category: "Corporate brand website",
    headline: "A clear home for product and brand information.",
    summary:
      "A public-facing brand website connecting product information, educational articles, frequently asked questions, and shopping links.",
    context: "Professional work delivered through an employer",
    role: "Frontend & backend development",
    delivery: "Through an employer",
    focus: ["Product information", "Brand content", "Customer guidance"],
    sections: [
      {
        title: "My contribution",
        text: "I personally built both the frontend and backend of the GynePro website. The work was delivered through my employer as part of my professional development experience.",
      },
      {
        title: "The website experience",
        text: "GynePro brings product information, educational articles, FAQs, and links to purchase into one public website. These give visitors several ways to understand the brand and find the information they need.",
      },
      {
        title: "The development foundation",
        text: "The project is included in my professional portfolio with PHP, CodeIgniter 3, and MySQL as its development stack. It represents my experience with established corporate brand websites alongside my work on business applications.",
      },
    ],
    relevance:
      "For a local business, the same information structure can make services, menus, product details, common questions, and contact options easier to find. The content and features would be scoped around your customers.",
  },
  fortima: {
    category: "Corporate brand website",
    headline:
      "Product information and purchase options, in one brand experience.",
    summary:
      "A product-led brand website bringing ingredient information, FAQs, educational articles, and retailer links together.",
    context: "Professional work delivered through an employer",
    role: "Frontend & backend development",
    delivery: "Through an employer",
    focus: [
      "Product information",
      "Frequently asked questions",
      "Retailer links",
    ],
    sections: [
      {
        title: "My contribution",
        text: "I personally built both the frontend and backend of the Fortima website. The work was delivered through my employer as part of my professional development experience.",
      },
      {
        title: "The website experience",
        text: "Fortima presents the product, its ingredients, and available pack sizes alongside answers to common questions. Retailer information and online shopping links give visitors a way to continue from learning about the product to finding where it is sold. The Women's Hub adds educational articles to the brand experience.",
      },
      {
        title: "The development foundation",
        text: "The website uses PHP, CodeIgniter 3, and MySQL. My work covered the public-facing frontend and the backend implementation, bringing the brand presentation and supporting application together within an established PHP framework.",
      },
    ],
    relevance:
      "A local retailer or service business can use a similar structure to explain its offerings, answer common questions, and show customers where to buy or how to get in touch. The pages and contact options would be planned around your business.",
  },
  lactezin: {
    category: "Corporate brand website",
    headline:
      "Product information supported by a library of educational content.",
    summary:
      "A brand website connecting product details, an article library, FAQs, newsletter registration, and links to online retailers.",
    context: "Professional work delivered through an employer",
    role: "Frontend & backend development",
    delivery: "Through an employer",
    focus: ["Product education", "Article library", "Newsletter registration"],
    sections: [
      {
        title: "My contribution",
        text: "I personally built both the frontend and backend of the Lactezin website. The work was delivered through my employer as part of my professional development experience.",
      },
      {
        title: "The website experience",
        text: "Lactezin connects its product information with an extensive Pimple Care Tips article library and frequently asked questions. Newsletter registration and a contact form provide ways for visitors to engage with the brand, while shopping links lead to online retailers.",
      },
      {
        title: "The development foundation",
        text: "The project combines PHP, CodeIgniter 3, and MySQL with a public-facing frontend. Building both sides of the website involved connecting the visual presentation with the backend application that supports the brand's online presence.",
      },
    ],
    relevance:
      "For a local business, useful articles and clear answers can support the main service or product pages. A catering business might publish menu guides and event-planning information, with inquiry options that help customers take the next step.",
  },
  phcare: {
    category: "Corporate brand website",
    headline: "A product range made easier to explore.",
    summary:
      "A brand website organizing product categories, detailed product information, and educational articles into a public-facing experience.",
    context: "Professional work delivered through an employer",
    role: "Frontend & backend development",
    delivery: "Through an employer",
    focus: ["Product categories", "Product details", "Educational articles"],
    sections: [
      {
        title: "My contribution",
        text: "I personally built both the frontend and backend of the pH Care website. The work was delivered through my employer as part of my professional development experience.",
      },
      {
        title: "The website experience",
        text: "pH Care organizes its range into wash, wipes, and spray categories. Visitors can explore individual products and their ingredients, sizes, and other details, while educational articles provide additional brand content beyond the product range.",
      },
      {
        title: "The development foundation",
        text: "The website uses PHP, CodeIgniter 3, and MySQL. My frontend and backend work brought the product presentation and supporting application into one website, demonstrating full-stack development for a corporate brand.",
      },
    ],
    relevance:
      "The same approach can help a store organize its product range or a caterer present menus and packages. Clear categories and consistent detail pages make it easier for customers to find relevant information before asking a question or making an inquiry.",
  },
  "vendor-platform": {
    category: "Business application",
    headline: "One back office for the work behind a sale.",
    summary:
      "A personal application bringing vendor records, product administration, order processing, and performance reporting into a central back office.",
    context: "Personal application project",
    role: "Application development",
    delivery: "Personal project",
    focus: ["Vendors & products", "Order processing", "Performance reporting"],
    sections: [
      {
        title: "The operational focus",
        text: "This personal project explores the work behind day-to-day commerce: managing vendors and products, processing orders, and reviewing performance. Those activities are brought into a central back office so related records can be managed together.",
      },
      {
        title: "What the application demonstrates",
        text: "Vendor and product administration provide the foundation for the workflow. Order processing supports the transactional side, while reporting gives an overview of activity. The interface shows how an operational application can bring records and reporting into the same working environment.",
      },
      {
        title: "The development foundation",
        text: "The application uses Vue on the frontend, Laravel on the backend, and PostgreSQL for its database. It is a personal project demonstrating application development, with a live link for reviewing the interface.",
      },
    ],
    relevance:
      "A store or vendor may need a smaller, more specific system. We would first review how your team receives stock, records sales, and checks totals, then agree on the features and reports that fit that workflow.",
  },
};
