import type { Dictionary } from "../en";

/** Arabic copy for the header, menus, mobile navigation and footer. */
const arLayout: Dictionary["layout"] = {
  header: {
    primaryNav: "التنقل الرئيسي",
    talkToTeam: "تحدّث مع فريقنا",
    ourProducts: "منتجاتنا",
    toggleTheme: "التبديل بين الوضع الفاتح والداكن",
  },
  sections: {
    solutions: "الحلول",
    resources: "الموارد",
    about: "من نحن",
  },
  freeTool: {
    label: "أداة الألوان المجانية",
    badge: "مجاني",
  },
  productMenu: {
    trigger: "المنتجات",
    viewAll: "عرض جميع المنتجات",
    moreOnTheWay: "المزيد من منتجات Wazely قادم قريباً.",
    comingSoon: "قريباً",
    title: "منتجات Wazely",
    intro: "أدوات مركّزة لمحادثات العملاء والعمليات اليومية وتصميم العلامة التجارية.",
    explore: "استكشف",
    open: "افتح",
    seePricing: "اطّلع على الأسعار",
    allProducts: "جميع المنتجات",
    categories: "فئات المنتجات",
    searchLabel: "ابحث في المنتجات",
    searchPlaceholder: "أبحث عن…",
    noResults: "لا توجد منتجات مطابقة لبحثك.",
    results: "نتائج البحث",
    resultCount: "{count} منتجات",
  },
  productCategories: {
    conversations: {
      label: "محادثات العملاء",
      description: "تحدّث مع عملائك عبر WhatsApp ونفّذ الحملات وأتمت الردود.",
    },
    operations: {
      label: "عمليات الأعمال",
      description: "المبيعات والمالية والمحاسبة والعمليات اليومية في نظام واحد.",
    },
    brand: {
      label: "العلامة التجارية والتصميم",
      description: "أدوات مجانية لبناء ألوان علامتك وتصديرها.",
    },
  },
  badges: {
    new: "جديد",
    soon: "قريباً",
  },
  knowledgeBaseMenu: {
    trigger: "مركز المعرفة",
    viewAll: "عرض جميع أدلة المساعدة",
    title: "المساعدة والأدلة",
    intro: "أدلة خطوة بخطوة لإعداد Wazely واستخدامه في عملك اليومي.",
    openGuides: "افتح الأدلة",
  },
  tiers: {
    pro: "احترافي",
    free: "مجاني",
  },
  products: {
    printdesk: { label: "PrintDesk", description: "حساب تكاليف الطباعة وإعداد عروض الأسعار والفواتير وتتبع الطلبات لشركات الطباعة ثلاثية الأبعاد." },
    crm: {
      label: "Wazely CRM",
      description: "محادثات العملاء والحملات والأتمتة",
      imageAlt: "لوحة تحكم Wazely CRM",
    },
    erp: {
      label: "Wazely ERP",
      description: "المبيعات والمالية والمحاسبة والعمليات",
      imageAlt: "لوحة تحكم Wazely ERP",
    },
    color: {
      label: "Wazely Color",
      description:
        "أداة مجانية بالذكاء الاصطناعي لألوان علامتك: لوحات وألواح وتصدير",
      imageAlt: "مولّد لوحات الألوان في Wazely Color",
    },
  },
  knowledgeBases: {
    crm: {
      label: "Wazely CRM",
      description: "الإعداد وWhatsApp وجهات الاتصال والحملات والأتمتة",
      imageAlt: "صندوق الوارد المشترك في Wazely CRM",
    },
    erp: {
      label: "Wazely ERP",
      description: "المبيعات والمشتريات والمدفوعات والمحاسبة والتقارير",
      imageAlt: "تقارير Wazely ERP",
    },
  },
  mobile: {
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    title: "القائمة",
    description: "تصفّح موقع Wazely.",
    navLabel: "قائمة الجوال",
    products: "المنتجات",
    viewAllProducts: "عرض جميع المنتجات",
    knowledgeBase: "مركز المعرفة",
  },
  footer: {
    ctaKicker: "لنُعِدّ منظومتك معاً",
    ctaHeading: "اجمع عمل العملاء وعمليات الأعمال في مكان واحد.",
    getInTouch: "تواصل معنا",
    blurb:
      "Wazely شركة برمجيات تطوّر منتجات مركّزة مدعومة بالذكاء الاصطناعي للشركات النامية. تبدأ عائلة منتجاتنا بـ Wazely CRM و Wazely ERP و Wazely Color، والمزيد في الطريق.",
    social: {
      facebook: "Facebook",
      instagram: "Instagram",
    },
    groups: {
      products: "المنتجات",
      solutions: "الحلول",
      freeTool: "أداة مجانية",
      resources: "الموارد",
      company: "الشركة",
    },
    links: {
      crm: "Wazely CRM",
      erp: "Wazely ERP",
      color: "Wazely Color",
      printdesk: "PrintDesk",
      customerConversations: "محادثات العملاء",
      businessOperations: "عمليات الأعمال",
      brandAndDesign: "العلامة التجارية والتصميم",
      colorToolkit: "أدوات ألوان العلامة بالذكاء الاصطناعي",
      blog: "المدونة",
      knowledgeBase: "مركز المعرفة",
      crmHelp: "مركز مساعدة CRM",
      erpHelp: "مركز مساعدة ERP",
      faq: "الأسئلة الشائعة",
      about: "عن Wazely",
      howItWorks: "آلية العمل",
      contact: "تواصل معنا",
    },
    legalNav: "روابط قانونية",
    copyright: "© {year} Wazely. جميع الحقوق محفوظة.",
    serving: "نخدم الشركات في {markets}",
  },
};

export default arLayout;
