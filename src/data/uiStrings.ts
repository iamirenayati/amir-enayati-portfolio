import type { Locale } from '../types/portfolio';

export interface UiStrings {
  meta: {
    title: string;
  };
  nav: {
    skipLink: string;
    primaryAria: string;
    mobileAria: string;
    projects: string;
    experience: string;
    education: string;
    askAi: string;
    downloadCv: string;
    downloadCvShort: string;
    switchToLight: string;
    switchToDark: string;
    toggleLangLabel: string;
    toggleLangAria: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    exploreProjects: string;
    askAmirAi: string;
    downloadCv: string;
    githubAria: string;
    linkedinAria: string;
    telemetry: {
      practiceLabel: string;
      practiceValue: string;
      graduateLabel: string;
      graduateValue: string;
      coreLabel: string;
      coreValue: string;
    };
  };
  coreStage: {
    title: string;
    subtitle: string;
  };
  about: {
    index: string;
    eyebrow: string;
    title: string;
    focusPrefix: string;
  };
  projects: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    exhibitPrefix: string;
    additionalHeading: string;
    additionalSubheading: string;
    inspectCaseStudy: string;
    repository: string;
    liveDemo: string;
  };
  caseStudyModal: {
    closeAria: string;
    overview: string;
    visualMedia: string;
    architectureFlow: string;
    technicalHighlights: string;
    implementationStatus: string;
    github: string;
    liveDemo: string;
    close: string;
  };
  schematic: {
    headerPrefix: string;
    badge: string;
  };
  prototypes: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    pill: string;
  };
  experience: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    professionalHeading: string;
    earlierHeading: string;
  };
  education: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    degreesHeading: string;
    inProgress: string;
    completed: string;
    languagesHeading: string;
    researchHeading: string;
    trainingHeading: string;
  };
  chat: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    suggestedHeading: string;
    askChip: string;
    headerTitle: string;
    headerSubtitle: string;
    reset: string;
    liveRegionAria: string;
    welcomeMessage: string;
    thinking: string;
    inputLabel: string;
    inputHint: string;
    inputPlaceholder: string;
    charsLeft: string;
    send: string;
    sending: string;
    fallbackEmptyNotice: string;
    fallbackUnavailableNotice: string;
    fallbackUnreachableNotice: string;
    genericError: string;
  };
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    copied: string;
    copyEmail: string;
    locationLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    downloadResume: string;
    pdfBadge: string;
  };
  footer: {
    tagline: string;
    top: string;
    projects: string;
    cvPdf: string;
  };
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
  en: {
    meta: {
      title: 'Amir Hossein Enayati — Applied AI Engineer & AI-Native Builder',
    },
    nav: {
      skipLink: 'Skip to main content',
      primaryAria: 'Primary',
      mobileAria: 'Mobile',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      askAi: 'Ask AI',
      downloadCv: 'Download CV',
      downloadCvShort: 'CV',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      toggleLangLabel: 'فارسی',
      toggleLangAria: 'تغییر زبان به فارسی',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      badge: 'The AI-Native Builder',
      exploreProjects: 'Explore Projects',
      askAmirAi: 'Ask Amir AI',
      downloadCv: 'Download CV',
      githubAria: 'Amir Hossein Enayati on GitHub',
      linkedinAria: 'Amir Hossein Enayati on LinkedIn',
      telemetry: {
        practiceLabel: 'Current Practice',
        practiceValue: 'Independent AI Engineer · Pardis Technology Park ecosystem',
        graduateLabel: 'Graduate Track',
        graduateValue: 'M.Sc. Artificial Intelligence · Shahid Beheshti University (In Progress)',
        coreLabel: 'Engineering Core',
        coreValue: 'LLMs · RAG · MCP · AI Agents · Local AI · Python / SQL / n8n',
      },
    },
    coreStage: {
      title: 'The Intelligence Core',
      subtitle: 'Research · Reasoning · Creation',
    },
    about: {
      index: '01 / 07',
      eyebrow: 'Profile & Stack',
      title: 'Turning ambiguous workflows into working AI tools',
      focusPrefix: 'Focus',
    },
    projects: {
      index: '02 / 07',
      eyebrow: 'Selected AI Portfolio',
      title: 'Flagship AI prototypes & system architectures',
      subtitle:
        'Open-source-based and local AI prototypes engineered around agentic RAG, read-only Text-to-SQL safety, and MCP workflows. Select any showcase to inspect its full case study.',
      exhibitPrefix: 'EXHIBIT',
      additionalHeading: 'Additional Applied Projects',
      additionalSubheading: 'Thesis · Workflow Automation · Operational Analytics',
      inspectCaseStudy: 'Inspect Case Study',
      repository: 'Repository',
      liveDemo: 'Live Demo',
    },
    caseStudyModal: {
      closeAria: 'Close case study',
      overview: 'Overview',
      visualMedia: 'Visual Media',
      architectureFlow: 'Architecture Flow',
      technicalHighlights: 'Technical Highlights',
      implementationStatus: 'Implementation Status',
      github: 'GitHub',
      liveDemo: 'Live Demo',
      close: 'Close',
    },
    schematic: {
      headerPrefix: 'System Architecture',
      badge: 'Prototype Schematic',
    },
    prototypes: {
      index: '03 / 07',
      eyebrow: 'Business Prototypes',
      title: 'Pre-launch product concepts',
      subtitle:
        'Early-stage commercial builds in exploration—documented transparently without fabricated screenshots or live launch claims.',
      pill: 'Pre-launch · Not yet launched',
    },
    experience: {
      index: '04 / 07',
      eyebrow: 'Experience Ledger',
      title: 'Automation, operations & applied AI',
      subtitle:
        'Chronological track record across Pardis Technology Park, NetBina, Miare, and Iran University of Science & Technology.',
      professionalHeading: 'Professional Experience',
      earlierHeading: 'Earlier Experience · Iran University of Science & Technology',
    },
    education: {
      index: '05 / 07',
      eyebrow: 'Education & Credentials',
      title: 'Academic foundation & research',
      subtitle:
        'Graduate Artificial Intelligence studies paired with an Industrial Engineering degree, knowledge distillation manuscript, and applied certifications.',
      degreesHeading: 'Degrees',
      inProgress: 'In Progress',
      completed: 'Completed',
      languagesHeading: 'Languages',
      researchHeading: 'Research',
      trainingHeading: 'Selected Training & Certifications',
    },
    chat: {
      index: '06 / 07',
      eyebrow: 'Interactive Career AI',
      title: 'Ask Amir AI',
      subtitle: 'Get to know Amir, his experience, and his projects.',
      suggestedHeading: 'Suggested Questions',
      askChip: 'ASK',
      headerTitle: 'Ask Amir AI',
      headerSubtitle: 'Grounded in verified resume · English & فارسی',
      reset: 'Reset',
      liveRegionAria: 'Conversation with Ask Amir AI',
      welcomeMessage:
        "Hi — I'm Ask Amir AI. Ask me in English or Persian (فارسی) about Amir Hossein Enayati's applied AI projects, RAG/MCP experience, engineering workflow, or role fit.",
      thinking: 'Thinking...',
      inputLabel: 'Ask a question (English or فارسی)',
      inputHint:
        "Press Enter to send, Shift+Enter for newline. Grounded strictly in Amir's verified resume.",
      inputPlaceholder:
        'e.g. How does Amir use RAG and MCP? / درباره پروژه‌های امیر بپرسید...',
      charsLeft: 'left',
      send: 'Send',
      sending: 'Sending',
      fallbackEmptyNotice: 'Answered using the verified profile FAQ fallback.',
      fallbackUnavailableNotice:
        'Live Groq stream is currently unavailable; answered from the grounded FAQ fallback.',
      fallbackUnreachableNotice:
        'Answered from the grounded profile FAQ fallback because the chat API was unreachable.',
      genericError: 'Unable to process your question.',
    },
    contact: {
      index: '07 / 07',
      eyebrow: 'Contact',
      title: 'Ready to build practical AI systems',
      subtitle:
        'Open to Applied AI Engineer, AI-Native Product Builder, and Agentic Systems roles—remote or hybrid.',
      copied: 'Copied',
      copyEmail: 'Copy Email',
      locationLabel: 'Location',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      downloadResume: 'Download Resume PDF',
      pdfBadge: 'PDF',
    },
    footer: {
      tagline: 'The AI-Native Builder',
      top: 'Top',
      projects: 'Projects',
      cvPdf: 'CV (PDF)',
    },
  },
  fa: {
    meta: {
      title: 'امیرحسین عنایتی — مهندس هوش مصنوعی کاربردی و سازندهٔ محصولات AI-Native',
    },
    nav: {
      skipLink: 'پرش به محتوای اصلی',
      primaryAria: 'منوی اصلی',
      mobileAria: 'منوی موبایل',
      projects: 'پروژه‌ها',
      experience: 'تجربیات',
      education: 'تحصیلات',
      askAi: 'پرسش از هوش مصنوعی',
      downloadCv: 'دانلود رزومه',
      downloadCvShort: 'رزومه',
      switchToLight: 'تغییر به حالت روشن',
      switchToDark: 'تغییر به حالت تیره',
      toggleLangLabel: 'EN',
      toggleLangAria: 'Switch language to English',
      openMenu: 'باز کردن منو',
      closeMenu: 'بستن منو',
    },
    hero: {
      badge: 'سازندهٔ محصولات AI-Native',
      exploreProjects: 'مشاهدهٔ پروژه‌ها',
      askAmirAi: 'گفت‌وگو با دستیار هوشمند',
      downloadCv: 'دانلود رزومه (PDF)',
      githubAria: 'گیت‌هاب امیرحسین عنایتی',
      linkedinAria: 'لینکدین امیرحسین عنایتی',
      telemetry: {
        practiceLabel: 'فعالیت فعلی',
        practiceValue: 'مهندس مستقل هوش مصنوعی · اکوسیستم پارک فناوری پردیس',
        graduateLabel: 'مسیر تحصیلات تکمیلی',
        graduateValue: 'کارشناسی ارشد هوش مصنوعی · دانشگاه شهید بهشتی (در حال تحصیل)',
        coreLabel: 'هستهٔ مهندسی',
        coreValue: 'LLMs · RAG · MCP · AI Agents · Local AI · Python / SQL / n8n',
      },
    },
    coreStage: {
      title: 'هستهٔ هوشمندی',
      subtitle: 'پژوهش · استدلال · خلق محصول',
    },
    about: {
      index: '01 / 07',
      eyebrow: 'پروفایل و فناوری‌ها',
      title: 'تبدیل فرآیندهای مبهم به ابزارهای کاربردی هوش مصنوعی',
      focusPrefix: 'تمرکز',
    },
    projects: {
      index: '02 / 07',
      eyebrow: 'پورتفولیوی منتخب هوش مصنوعی',
      title: 'نمونه‌های اولیه شاخص و معماری سیستم‌ها',
      subtitle:
        'نمونه‌های اولیهٔ مبتنی بر متن‌باز و هوش مصنوعی محلی با تمرکز بر RAG ایجنتی، ایمنی Text-to-SQL فقط-خواندنی و جریان‌های MCP. برای بررسی مطالعهٔ موردی هر پروژه کلیک کنید.',
      exhibitPrefix: 'نمونه',
      additionalHeading: 'سایر پروژه‌های کاربردی',
      additionalSubheading: 'پایان‌نامه · اتوماسیون جریان کار · تحلیل عملیات',
      inspectCaseStudy: 'مشاهدهٔ مطالعهٔ موردی',
      repository: 'مخزن کد',
      liveDemo: 'دموی زنده',
    },
    caseStudyModal: {
      closeAria: 'بستن مطالعهٔ موردی',
      overview: 'نمای کلی',
      visualMedia: 'رسانه‌های تصویری',
      architectureFlow: 'جریان معماری سیستم',
      technicalHighlights: 'نکات فنی کلیدی',
      implementationStatus: 'وضعیت پیاده‌سازی',
      github: 'گیت‌هاب',
      liveDemo: 'دموی زنده',
      close: 'بستن',
    },
    schematic: {
      headerPrefix: 'معماری سیستم',
      badge: 'شماتیک نمونهٔ اولیه',
    },
    prototypes: {
      index: '03 / 07',
      eyebrow: 'نمونه‌های اولیه کسب‌وکار',
      title: 'مفاهیم محصول پیش‌عرضه',
      subtitle:
        'ساخته‌های تجاری در مرحلهٔ کاوش و پیش‌عرضه — مستندسازی‌شده با شفافیت کامل و بدون تصاویر ساختگی یا ادعای راه‌اندازی زنده.',
      pill: 'پیش‌عرضه · هنوز راه‌اندازی نشده',
    },
    experience: {
      index: '04 / 07',
      eyebrow: 'سوابق کاری و پژوهشی',
      title: 'اتوماسیون، عملیات و هوش مصنوعی کاربردی',
      subtitle:
        'کارنامهٔ زمانی همکاری در پارک فناوری پردیس، نت‌بینا، میاره و دانشگاه علم و صنعت ایران.',
      professionalHeading: 'تجربیات حرفه‌ای',
      earlierHeading: 'تجربیات پیشین · دانشگاه علم و صنعت ایران',
    },
    education: {
      index: '05 / 07',
      eyebrow: 'تحصیلات و مدارک',
      title: 'پایهٔ آکادمیک و پژوهش',
      subtitle:
        'تحصیلات تکمیلی هوش مصنوعی در کنار کارشناسی مهندسی صنایع، دست‌نوشتهٔ پژوهشی تقطیر دانش و دوره‌های تخصصی کاربردی.',
      degreesHeading: 'مدارک تحصیلی',
      inProgress: 'در حال تحصیل',
      completed: 'تکمیل‌شده',
      languagesHeading: 'زبان‌ها',
      researchHeading: 'پژوهش',
      trainingHeading: 'دوره‌ها و گواهینامه‌های منتخب',
    },
    chat: {
      index: '06 / 07',
      eyebrow: 'دستیار هوشمند شغلی',
      title: 'پرسش از دستیار امیر',
      subtitle: 'با سوابق، پروژه‌ها و توانمندی‌های امیرحسین عنایتی آشنا شوید.',
      suggestedHeading: 'پرسش‌های پیشنهادی',
      askChip: 'بپرسید',
      headerTitle: 'دستیار هوشمند امیر (Ask Amir AI)',
      headerSubtitle: 'مبتنی بر رزومهٔ تاییدشده · فارسی و انگلیسی',
      reset: 'شروع مجدد',
      liveRegionAria: 'گفت‌وگو با دستیار هوشمند امیر',
      welcomeMessage:
        'سلام — من دستیار هوشمند امیرحسین عنایتی هستم. می‌توانید به فارسی یا انگلیسی دربارهٔ پروژه‌های هوش مصنوعی کاربردی، تجربهٔ RAG و MCP، روش کار یا تناسب شغلی او بپرسید.',
      thinking: 'در حال پردازش...',
      inputLabel: 'پرسش خود را بنویسید (فارسی یا انگلیسی)',
      inputHint:
        'برای ارسال Enter و برای خط جدید Shift+Enter بزنید. پاسخ‌ها دقیقاً بر اساس رزومهٔ تاییدشده تولید می‌شوند.',
      inputPlaceholder:
        'مثلاً: تجربهٔ امیر در RAG و MCP چیست؟ / Ask in English or فارسی...',
      charsLeft: 'کاراکتر باقی‌مانده',
      send: 'ارسال',
      sending: 'در حال ارسال',
      fallbackEmptyNotice: 'پاسخ از پایگاه پرسش‌های متداول تاییدشده ارائه شد.',
      fallbackUnavailableNotice:
        'استریم زندهٔ Groq موقتاً در دسترس نیست؛ پاسخ از پرسش‌های متداول تاییدشده ارائه شد.',
      fallbackUnreachableNotice:
        'به دلیل در دسترس نبودن API، پاسخ از پایگاه پرسش‌های متداول تاییدشده ارائه شد.',
      genericError: 'امکان پردازش پرسش شما در حال حاضر وجود ندارد.',
    },
    contact: {
      index: '07 / 07',
      eyebrow: 'تماس و همکاری',
      title: 'آماده برای ساخت سیستم‌های کاربردی AI',
      subtitle:
        'آمادهٔ همکاری در نقش‌های Applied AI Engineer، سازندهٔ محصولات AI-Native و سیستم‌های ایجنتی — به‌صورت ریموت یا حضوری.',
      copied: 'کپی شد',
      copyEmail: 'کپی ایمیل',
      locationLabel: 'موقعیت',
      githubLabel: 'گیت‌هاب',
      linkedinLabel: 'لینکدین',
      downloadResume: 'دانلود رزومه PDF',
      pdfBadge: 'PDF',
    },
    footer: {
      tagline: 'سازندهٔ محصولات AI-Native',
      top: 'بالای صفحه',
      projects: 'پروژه‌ها',
      cvPdf: 'رزومه (PDF)',
    },
  },
};
