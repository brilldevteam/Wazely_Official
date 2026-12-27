/** English copy for the homepage sections. */
const enHome = {
  hero: {
    badge: "AI built into our products",
    heading: "Smarter business software, with AI built in where it counts",
    copy: "Wazely builds focused, easy-to-use products for the work businesses do every day, starting with Wazely CRM, Wazely ERP and the free Wazely Color, with more on the way.",
    explore: "Explore our products",
    talk: "Talk to our team",
  },

  trust: {
    label: "Works with the tools your team already uses",
  },

  intro: {
    eyebrow: "About Wazely",
    heading:
      "We are a software company building focused products for growing businesses across the GCC, one everyday problem at a time.",
    summaries: {
      printdesk: "Calculate print costs, send quotes and invoices, track production, and sell through your own online shop.",
      crm: "WhatsApp conversations, contacts, campaigns and automation for customer-facing teams.",
      erp: "Quotes, invoices, payments, purchases and accounts for everyday operations.",
      color:
        "AI brand color palettes with contrast checks and ready-to-use exports.",
    },
    tiers: {
      Pro: "Pro",
      Free: "Free",
    },
    next: {
      title: "More products on the way",
      copy: "We are building the next focused tools in the Wazely family. Tell us what your business needs.",
      cta: "Share what you need",
    },
  },

  ai: {
    eyebrow: "Our approach to AI",
    heading: "AI where it saves your team time",
    copy: "We add AI to Wazely products when it removes real work, like helping with customer conversations or turning a short brief into a brand palette. Your team stays in charge of the decisions.",
    cta: "Ask us about AI for your team",
    features: [
      {
        product: "Wazely CRM",
        title: "AI agent",
        copy: "An AI agent inside Wazely CRM that helps your team handle customer conversations.",
      },
      {
        product: "Wazely CRM",
        title: "Chat that knows your business",
        copy: "OpenAI-powered chat that uses your own business data, plus a ChatGPT integration.",
      },
      {
        product: "Wazely CRM",
        title: "Text and voice conversation AI",
        copy: "Handle customer conversations in both text and voice.",
      },
      {
        product: "Wazely Color",
        title: "AI color palettes",
        copy: "Describe your brand in a sentence and get a palette that is ready to use.",
      },
    ],
  },

  solutions: {
    eyebrow: "Solutions",
    heading: "Solutions for the work that keeps your business moving",
    copy: "Pick the area you want to improve first. Each one runs on its own Wazely product.",
    tabsLabel: "Wazely solutions",
    knowMore: "Know more about {product}",
    imageAlt: "{product} screen",
    items: {
      crm: {
        tab: "Customer conversations",
        title: "Every customer conversation in one shared inbox",
        copy: "Your team replies from one business number, with each customer's history, tags and notes in view.",
        features: [
          "Shared WhatsApp inbox",
          "Agent assignment and notes",
          "Contacts, tags and segments",
          "Broadcast campaigns",
          "Chatbot automation",
          "Appointment booking",
        ],
        banner: "Start with Wazely CRM and set it up around your team.",
        bannerCta: "Try the demo",
      },
      erp: {
        tab: "Sales and accounting",
        title: "From quotation to paid invoice, without retyping",
        copy: "Quotes, invoices, payments and accounts stay on one connected record, with reports ready when you need them.",
        features: [
          "Quotations and invoices",
          "Purchase orders",
          "Customer and vendor payments",
          "Chart of accounts",
          "Multi-currency payments",
          "Business reports",
        ],
        banner: "Ready to connect quotes, invoices and accounts?",
        bannerCta: "Talk to our team",
      },
      color: {
        tab: "Brand and design",
        title: "Brand colors in minutes, not days",
        copy: "Describe your brand and get a palette you can use straight away, checked for accessibility.",
        features: [
          "AI color palettes",
          "Brand boards",
          "WCAG contrast checks",
          "Gradient generator",
          "CSS and Tailwind exports",
          "Figma exports",
        ],
        banner: "Build your brand palette for free.",
        bannerCta: "Open Wazely Color",
      },
    },
  },

  capabilities: {
    eyebrow: "What you can do today",
    heading: "Capabilities across our products",
    copy: "A few of the things teams already do with Wazely, with more added as our product family grows.",
    learnMore: "Learn more about {title}",
    /** Same order as the icons and links in home-products.tsx. */
    items: [
      {
        tag: "CRM",
        title: "Shared WhatsApp inbox",
        copy: "Reply from one business number, with full customer history.",
      },
      {
        tag: "CRM",
        title: "Broadcast campaigns",
        copy: "Send approved templates and track delivery and reads.",
      },
      {
        tag: "CRM",
        title: "Chatbot automation",
        copy: "Build flows and auto-replies visually, without code.",
      },
      {
        tag: "ERP",
        title: "Quotes and invoices",
        copy: "Convert an accepted quote into an invoice in one step.",
      },
      {
        tag: "ERP",
        title: "Payments and accounts",
        copy: "Customer and vendor payments update your books.",
      },
      {
        tag: "CRM + ERP",
        title: "Roles and permissions",
        copy: "Decide who can view, create, update or manage.",
      },
    ],
    banner: "Not sure which Wazely product fits? We’ll help you choose.",
    bannerCta: "Talk to our team",
  },

  process: {
    eyebrow: "How it works",
    heading: "Getting started with Wazely",
    copy: "The same simple path for every product in the Wazely family.",
    stepLabel: "Step {number}",
    steps: [
      {
        title: "Choose a product",
        copy: "Start with the Wazely product that fits the work in front of you.",
      },
      {
        title: "Set up your workspace",
        copy: "Add your business details and the way your team works.",
      },
      {
        title: "Invite your team",
        copy: "Bring teammates in and choose what each person can see and do.",
      },
      {
        title: "Connect your tools",
        copy: "Link the channels and apps you already use, like WhatsApp.",
      },
      {
        title: "Learn as you go",
        copy: "Step-by-step guides in the knowledge base cover setup and daily work.",
      },
      {
        title: "Grow with Wazely",
        copy: "Add more Wazely products as your business and our family grow.",
      },
    ],
  },

  story: {
    eyebrow: "Sound familiar?",
    heading:
      "When work is spread across apps, your team spends the day asking where things are",
    copy: "Contacts in one app, invoices in another, customer chats on personal phones. Wazely keeps conversations, quotes and payments in one place, so the answer is already on screen.",
    primary: "Book a free call",
    secondary: "Try the demo",
    chatLabel: "Team chat · today",
    listLabel: "Typical questions from a team using scattered tools",
    questions: [
      {
        initials: "OM",
        name: "Omar",
        text: "Who replied to the customer from yesterday?",
      },
      {
        initials: "LA",
        name: "Layla",
        text: "Which version of the quote is the final one?",
      },
      {
        initials: "YK",
        name: "Yusuf",
        text: "Has invoice 1042 been paid yet?",
      },
    ],
    answer: "With Wazely, each answer is one click away.",
  },

  audience: {
    eyebrow: "Who it’s for",
    heading: "Built for the way GCC teams work",
    /** Same order as the icons in home-products.tsx. */
    items: [
      {
        title: "Retail and e-commerce",
        copy: "Answer product questions on WhatsApp, send catalog broadcasts and connect your Shopify store.",
        tags: ["CRM", "Campaigns"],
      },
      {
        title: "Service businesses",
        copy: "Take bookings over WhatsApp, follow up automatically and invoice when the job is done.",
        tags: ["CRM", "ERP"],
      },
      {
        title: "Trading and distribution",
        copy: "Raise purchase orders, track stock across warehouses and keep vendor payments in order.",
        tags: ["ERP", "Reports"],
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Questions, answered",
    copy: "The things teams usually ask before they start with Wazely.",
    filterLabel: "Filter questions",
    all: "All",
    /** Filters are built from the categories, in the order they first appear. */
    items: [
      {
        category: "About Wazely",
        question: "What is Wazely?",
        answer:
          "Wazely is a software company that builds focused, AI-powered business products for growing teams across the GCC. Our product family currently includes Wazely CRM, Wazely ERP and the free Wazely Color.",
      },
      {
        category: "About Wazely",
        question: "Will Wazely release more products?",
        answer:
          "Yes. More products are in development. Each new product will focus on one part of everyday business work, and you will be able to use it on its own or alongside the products you already have.",
      },
      {
        category: "Getting started",
        question: "Can I use Wazely CRM and Wazely ERP separately?",
        answer:
          "Yes. CRM and ERP are two independent products. Start with whichever one matches the work in front of you, or run both if you need customer conversations and business operations connected.",
      },
      {
        category: "Wazely CRM",
        question: "Does Wazely CRM replace WhatsApp Business?",
        answer:
          "Wazely connects to your WhatsApp Business or Cloud API account, so your agents work from a shared inbox under one business number instead of a personal phone, with contact history and assignment visible to the whole team.",
      },
      {
        category: "Wazely ERP",
        question:
          "Can a quotation turn into an invoice without re-entering it?",
        answer:
          "Yes. In Wazely ERP, an accepted quotation converts directly into a sales invoice, keeping customer, item, and pricing details intact instead of retyping them.",
      },
      {
        category: "Wazely ERP",
        question: "Does Wazely ERP handle payments in more than one currency?",
        answer:
          "Customer and vendor payments support recording a transaction currency and exchange rate alongside your company's base currency, so foreign-currency receipts stay accurate in your books.",
      },
      {
        category: "Wazely Color",
        question: "Is Wazely Color actually free?",
        answer:
          "Yes. Wazely Color is a free AI-powered brand color toolkit: generate palettes, build brand boards, check WCAG contrast, and export to CSS, Tailwind, or Figma.",
      },
      {
        category: "Getting started",
        question: "Can I control what each team member can see or do?",
        answer:
          "Yes. Both products support role-based permissions, so you can control access by action (view, create, update, manage) rather than giving every teammate full access.",
      },
    ],
    help: {
      title: "Still have a question?",
      copy: "Our team can help you pick the right product and get set up.",
      knowledgeBase: "Knowledge base",
      talk: "Talk to our team",
    },
  },

  contact: {
    eyebrow: "Contact",
    heading: "Talk to our team",
    intro:
      "Tell us what your team is working through. We’ll help you find a practical starting point with Wazely.",
    note: "A few details are enough to start the conversation.",
    explore: "Explore our products",
    formEyebrow: "Get in touch",
    formTitle: "Send us a note",
    formCopy: "Share your question or idea below.",
  },

  /** Contact form on the homepage and the contact page. */
  contactForm: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "How can we help?",
    product: "I’m interested in",
    productOptions: {
      general: "General question",
      crm: "Wazely CRM",
      erp: "Wazely ERP",
      color: "Wazely Color",
    },
    send: "Send message",
    sending: "Sending...",
    sentTitle: "Message sent!",
    sentCopy:
      "Thanks for reaching out. Our team will get back to you within one business day.",
    sentAnother: "Send another message",
    /** Keyed by the `code` that /api/contact returns. */
    errors: {
      generic: "Something went wrong. Please try again.",
      not_configured: "Contact form is not configured yet.",
      invalid_request: "Invalid request.",
      missing_fields: "Name, email, and message are all required.",
      invalid_email: "Enter a valid email address.",
      send_failed: "Could not send your message. Please try again.",
    },
  },
};

export default enHome;
