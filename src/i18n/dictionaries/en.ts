import enHome from "./en/home";
import enLayout from "./en/layout";
import enProduct from "./en/product";

/**
 * English copy for wazely.io. The Arabic dictionary (ar.ts) must have exactly
 * the same shape; TypeScript enforces this.
 *
 * Strings may contain {placeholders}, filled in with format() from
 * src/i18n/config.ts.
 */
const en = {
  meta: {
    siteTitle: "WhatsApp CRM and ERP Software for GCC Businesses | Wazely",
    siteDescription:
      "Wazely builds AI-powered WhatsApp CRM and ERP software for growing businesses in Qatar, Saudi Arabia, UAE and the GCC. Prices in QAR.",
    organizationDescription:
      "Wazely builds AI-powered CRM and ERP software for growing businesses in Qatar, Saudi Arabia, the UAE and across the GCC.",
    ogImageAlt: "Wazely connected CRM and ERP business software",
  },

  common: {
    pageNames: {
      blog: "Blog",
      home: "Home",
      pricing: "Pricing",
      knowledgeBase: "Knowledge Base",
      about: "About",
      contact: "Contact",
      privacy: "Privacy policy",
      terms: "Terms of service",
    },
    homeLabel: "Wazely home",
    switchLanguage: "العربية",
    switchLanguageLabel: "اقرأ هذه الصفحة بالعربية",
    skipToContent: "Skip to content",
    tryDemo: "Try the demo",
    bookDemo: "Book a demo",
    exploreProducts: "Explore products",
    seeWhatItCanDo: "See what it can do",
    availableNow: "Available now",
    mostPopular: "Most popular",
    comingSoon: "Coming soon",
    openProduct: "Open {name}",
    visitKnowledgeBase: "Visit the Knowledge Base",
    chatWithUs: "Chat with us",
    whatsappAria: "Chat with the Wazely team on WhatsApp at {number}",
    whatsappGreeting:
      "Hi Wazely team, I'd like to learn more about your products.",
    home: "Home",
    breadcrumb: "Breadcrumb",
    lastUpdated: "Last updated {date}",
    countries: [
      "Qatar",
      "Saudi Arabia",
      "United Arab Emirates",
      "Kuwait",
      "Bahrain",
      "Oman",
    ],
  },

  blog: {
    meta: {
      title: "Blog: WhatsApp CRM and ERP guides for GCC businesses",
      description:
        "Practical articles on WhatsApp CRM, ERP, sales automation, and running a growing business in Qatar, Saudi Arabia, the UAE and the GCC.",
      ogImageAlt: "The Wazely blog",
    },
    eyebrow: "Wazely Blog",
    heading: "Practical ideas for growing GCC businesses.",
    copy: "Guides and articles on WhatsApp CRM, ERP, sales automation, and the everyday operations that keep a growing business moving.",
    emptyTitle: "Our first articles are on the way.",
    emptyCopy:
      "We are preparing practical guides for GCC teams. In the meantime, explore the Knowledge Base for product help.",
    emptyAction: "Open the Knowledge Base",
    readArticle: "Read article",
    minuteRead: "{minutes} min read",
    byAuthor: "By {name}",
    publishedOn: "Published {date}",
    updatedOn: "Updated {date}",
    allArticles: "All articles",
    articleList: "Blog articles",
    readInOtherLanguage: "اقرأ هذا المقال بالعربية",
    ctaTitle: "Ready to see Wazely in action?",
    ctaCopy:
      "Tell us about your team and we will show you how Wazely CRM and ERP fit your workflow.",
    ctaAction: "Book a demo",
  },

  contact: {
    meta: {
      title: "Contact Wazely and Book a Demo",
      description:
        "Book a Wazely CRM or ERP demo, or talk to the Wazely team on WhatsApp or email about the right setup for your business.",
      ogImageAlt: "Contact Wazely and book a demo",
    },
    eyebrow: "Contact Wazely",
    heading: "Let's find the right Wazely setup for your team.",
    copy: "Book a demo of Wazely CRM or Wazely ERP, ask about pricing, or talk through your workflow. Reach us on WhatsApp or email, whichever suits you best.",
    formTitle: "Book a demo",
    formCopy: "Fill in a few details and send them straight to our team.",
    directTitle: "Talk to us directly",
    whatsapp: "WhatsApp",
    email: "Email",
    nextTitle: "What happens next",
    steps: [
      {
        title: "Share what you need",
        description:
          "Tell us about your team, the product you're interested in, and the work you want to simplify.",
      },
      {
        title: "Talk with our team",
        description:
          "We reply on WhatsApp or email to understand your workflow and answer your questions.",
      },
      {
        title: "See Wazely in action",
        description:
          "Get a walkthrough focused on your use case, along with the plan that fits your stage.",
      },
    ],
  },

  form: {
    name: "Your name *",
    namePlaceholder: "Full name",
    company: "Company",
    companyPlaceholder: "Company name",
    product: "Product *",
    chooseProduct: "Choose a product",
    notSure: "Not sure yet",
    teamSize: "Team size",
    select: "Select",
    teamSizes: ["1-5 people", "6-20 people", "21-100 people", "100+ people"],
    goal: "What would you like to achieve?",
    goalPlaceholder:
      "Tell us about your team, current tools, and what you want Wazely to help with.",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    sentWhatsApp:
      "WhatsApp opened with your request ready to send. Tap send and our team will reply there.",
    sentEmail: "Your email app opened with your request ready to send.",
    hint: "Your details open in WhatsApp or your email app so you can review them before sending.",
    message: {
      intro: "Hi Wazely team, I'd like to book a demo.",
      name: "Name",
      company: "Company",
      product: "Interested in",
      team: "Team size",
      message: "Message",
      subject: "Wazely demo request",
    },
  },

  about: {
    meta: {
      title: "About Wazely: CRM and ERP Software for the GCC",
      description:
        "Wazely is a software company building connected WhatsApp CRM and ERP products for growing businesses in Qatar, Saudi Arabia, the UAE and the GCC.",
    },
    eyebrow: "About Wazely",
    heading: "We build focused business software for growing GCC companies.",
    answer:
      "Wazely is a software company that builds connected CRM and ERP products for growing businesses in Qatar, Saudi Arabia, the United Arab Emirates, Kuwait, Bahrain and Oman. Wazely CRM manages WhatsApp customer conversations, campaigns and automation. Wazely ERP manages sales, purchasing, payments, accounting and reporting. Wazely Color is a free AI brand color toolkit.",
    factsTitle: "Wazely at a glance",
    facts: {
      company: "Company",
      companyValue: "Wazely",
      products: "Products",
      productsValue: "Wazely CRM, Wazely ERP, Wazely Color",
      markets: "Countries served",
      languages: "Website languages",
      languagesValue: "English and Arabic",
      billing: "Billing currency",
      billingValue: "Qatari riyal (QAR), billed monthly",
      contact: "Contact",
      contactValue: "Message us from the contact page",
    },
    productsTitle: "What we make",
    productsCopy:
      "Each Wazely product focuses on one part of the business and does it well, so teams adopt only what they need.",
    approachTitle: "How we work",
    approach: [
      {
        title: "Focused products",
        description:
          "Separate products for customer work and for operations, instead of one oversized system that tries to do everything.",
      },
      {
        title: "Built for the region",
        description:
          "WhatsApp-first customer communication, pricing in QAR and a website in English and Arabic for teams across the GCC.",
      },
      {
        title: "Practical by default",
        description:
          "Workflows that match how growing teams already work: quotations to invoices, conversations to follow-ups, and clear reports.",
      },
    ],
    cta: {
      title: "Talk to the Wazely team.",
      primary: "Contact us",
      secondary: "See pricing",
    },
  },

  legal: {
    contactLine:
      "Questions about this policy? Send us a message from our contact page.",
    contactLink: "Contact Wazely",
  },

  privacy: {
    meta: {
      title: "Privacy Policy",
      description:
        "How Wazely collects, uses and protects personal information on wazely.io and in the Wazely CRM, Wazely ERP and Wazely Color products.",
    },
    heading: "Privacy Policy",
    intro:
      "This policy explains what personal information Wazely collects through wazely.io and our products, why we collect it, and the choices you have.",
    sections: [
      {
        title: "Who we are",
        paragraphs: [
          "Wazely builds the Wazely CRM, Wazely ERP and Wazely Color products. In this policy, “Wazely”, “we” and “us” mean the Wazely team that operates wazely.io and these products.",
        ],
      },
      {
        title: "Information you send us",
        paragraphs: [
          "The demo request form on wazely.io does not store your details on our website. It opens WhatsApp or your email app with your message ready, and you decide whether to send it.",
          "When you contact us on WhatsApp or by email, we receive the details you choose to share, such as your name, company, phone number, email address and message. We use them to reply, arrange demos and recommend a plan.",
        ],
      },
      {
        title: "Information stored on your device",
        paragraphs: [
          "wazely.io stores your light or dark theme choice in your browser’s local storage. It is not sent to us. We do not use advertising cookies on wazely.io.",
        ],
      },
      {
        title: "Data in Wazely products",
        paragraphs: [
          "When your business uses Wazely CRM or Wazely ERP, you control the customer, financial and business data you add. We process that data only to provide, secure and support the service for you.",
          "Wazely CRM connects to the WhatsApp Business Platform provided by Meta. Messages sent through WhatsApp are also handled under Meta’s terms and privacy policy.",
        ],
      },
      {
        title: "Sharing",
        paragraphs: [
          "We do not sell personal information. We share it only with service providers that help us run our products, such as hosting and messaging providers, when the law requires it, or with your permission.",
        ],
      },
      {
        title: "Retention and security",
        paragraphs: [
          "We keep personal information only as long as we need it for the purposes above or as the law requires, and we use reasonable technical and organisational measures to protect it.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "You can ask us to access, correct or delete the personal information we hold about you. Contact us using the details below and we will respond within a reasonable time.",
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "We may update this policy as our products change. The date at the top of this page shows when it was last updated.",
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: "Terms of Service",
      description:
        "The terms that apply when you use wazely.io and the Wazely CRM, Wazely ERP and Wazely Color products.",
    },
    heading: "Terms of Service",
    intro:
      "These terms apply when you visit wazely.io or use Wazely CRM, Wazely ERP or Wazely Color. By using them, you agree to these terms.",
    sections: [
      {
        title: "Using our products",
        paragraphs: [
          "You may use Wazely products for lawful business purposes. You are responsible for the accounts you create, the people you give access to and the data you add.",
        ],
      },
      {
        title: "Plans and billing",
        paragraphs: [
          "Paid plans are billed monthly in Qatari riyals (QAR) at the prices shown on our pricing page, unless we agree otherwise in writing. Discounts may apply to yearly plans.",
          "WhatsApp conversation charges set by Meta may apply in addition to your Wazely plan, depending on your WhatsApp Business setup.",
        ],
      },
      {
        title: "Acceptable use",
        paragraphs: [
          "You must not use Wazely to send spam or unsolicited messages, break WhatsApp or Meta policies, infringe other people’s rights or attempt to disrupt or gain unauthorised access to our systems.",
        ],
      },
      {
        title: "Your data",
        paragraphs: [
          "You keep ownership of the data you add to Wazely products. You give us permission to process it only as needed to provide and support the service. Our Privacy Policy explains how we handle personal information.",
        ],
      },
      {
        title: "Wazely Color",
        paragraphs: [
          "Wazely Color is provided free of charge and as is. You are responsible for checking that generated colours meet your brand and accessibility needs.",
        ],
      },
      {
        title: "Availability and changes",
        paragraphs: [
          "We work to keep Wazely available and secure, but we cannot promise uninterrupted service. We may improve or change features over time and will tell customers about significant changes.",
        ],
      },
      {
        title: "Liability",
        paragraphs: [
          "To the extent the law allows, Wazely is not liable for indirect or consequential losses arising from use of the website or products.",
        ],
      },
      {
        title: "Changes to these terms",
        paragraphs: [
          "We may update these terms. The date at the top of this page shows when they were last updated, and continued use means you accept the updated terms.",
        ],
      },
    ],
  },

  notFound: {
    title: "Page not found",
    heading: "We couldn’t find that page.",
    copy: "The page may have moved. Try one of these instead.",
    home: "Go to the homepage",
  },
  layout: enLayout,
  home: enHome,
  product: enProduct,
};

export default en;

type Widen<T> = T extends string
  ? string
  : T extends boolean
    ? boolean
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

export type Dictionary = Widen<typeof en>;
