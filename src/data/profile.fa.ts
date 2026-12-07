import type { ProfileData } from '../types/portfolio';

export const profileFa: ProfileData = {
  identity: {
    firstName: 'امیرحسین',
    lastName: 'عنایتی',
    fullName: 'امیرحسین عنایتی',
    headline: 'مهندس هوش مصنوعی کاربردی و سازندهٔ محصولات AI-Native',
    pillars: [
      'مهندس هوش مصنوعی کاربردی',
      'سازندهٔ محصولات AI-Native',
      'سیستم‌های ایجنتی و اتوماسیون',
    ],
    heroStatement: 'مسائل پیچیده را به محصولات کاربردی مبتنی بر هوش مصنوعی تبدیل می‌کنم.',
    location: 'تهران، ایران · آمادهٔ همکاری ریموت',
    resumeUrl: '/Amir-Hossein-Enayati-Resume.pdf',
    resumeFileName: 'Amir-Hossein-Enayati-Resume.pdf',
    contact: {
      email: 'iAmirhosseinenayati@gmail.com',
      github: 'https://github.com/iamirenayati/',
      linkedin: 'https://www.linkedin.com/in/amir-hossein-enayati/',
    },
  },
  about: {
    summary:
      'تجربهٔ فرآیندهای کسب‌وکار را با تحصیلات تکمیلی هوش مصنوعی ترکیب می‌کنم تا ابزارهای کاربردی مبتنی بر AI بسازم. تمرکز من بر تبدیل جریان‌های کاری مبهم به نمونه‌های اولیهٔ عملی از طریق پژوهش، کدنویسی ایجنتی، مدل‌های زبانی محلی و اعتبارسنجی چرخه‌ای است.',
    engineeringFocus: [
      'پژوهش و مسئله‌شناسی دقیق',
      'توسعهٔ چرخه‌ای با ایجنت‌های کدنویسی',
      'حریم خصوصی و نظارت انسانی',
    ],
  },
  technicalFocus: [
    {
      id: 'applied-ai',
      label: 'هوش مصنوعی کاربردی',
      items: ['LLMs', 'RAG', 'MCP', 'AI agents', 'Local AI'],
    },
    {
      id: 'development-automation',
      label: 'توسعه و اتوماسیون',
      items: ['Python', 'SQL', 'REST APIs', 'n8n', 'Git'],
    },
    {
      id: 'ai-assisted-engineering',
      label: 'مهندسی مبتنی بر هوش مصنوعی',
      items: ['Claude Code', 'OpenAI Codex', 'چرخه‌های ایجنتی تکرارپذیر'],
    },
    {
      id: 'additional-exposure',
      label: 'تجربه و آشنایی تکمیلی',
      items: ['LangGraph', 'LangChain', 'Ollama', 'Docker', 'LoRA / QLoRA'],
    },
  ],
  experience: [
    {
      id: 'independent-ai-engineer',
      role: 'مهندس مستقل هوش مصنوعی',
      organization: 'فریلنس · اکوسیستم پارک فناوری پردیس',
      location: 'پارک فناوری پردیس',
      period: 'مه ۲۰۲۶ – اکنون',
      group: 'professional',
      logoUrl: '/logos/pardis.png',
      logoAlt: 'لوگوی پارک فناوری پردیس',
      highlights: [
        'ساخت نمونه‌های اولیهٔ ابزارهای هوش مصنوعی با مدل‌های محلی، جریان‌های کاری ایجنتی و یکپارچه‌سازی APIها.',
        'پژوهش و بومی‌سازی فریم‌ورک‌های متن‌باز هوش مصنوعی با بهره‌گیری از توسعهٔ نرم‌افزار مبتنی بر AI.',
      ],
    },
    {
      id: 'process-automation-specialist',
      role: 'متخصص اتوماسیون فرآیندها',
      organization: 'نت‌بینا (NetBina)',
      location: 'تهران',
      period: 'اکتبر ۲۰۲۵ – آوریل ۲۰۲۶',
      group: 'professional',
      logoUrl: '/logos/netbina.png',
      logoAlt: 'لوگوی نت‌بینا',
      highlights: [
        'توسعهٔ اتوماسیون جریان‌های کاری و آزمایش یکپارچه‌سازی LLMها با استفاده از Python، APIها، MCP و n8n.',
        'کار بر روی مسیریابی اسناد و دسته‌بندی ایمیل‌ها برای ساده‌سازی و بهبود فرآیندهای کسب‌وکار.',
      ],
    },
    {
      id: 'operations-process-manager',
      role: 'مدیر فرآیندهای عملیات',
      organization: 'میاره (Miare)',
      location: 'ایستگاه نوآوری شریف',
      period: 'نوامبر ۲۰۲۴ – سپتامبر ۲۰۲۵',
      group: 'professional',
      logoUrl: '/logos/miare.png',
      logoAlt: 'لوگوی میاره',
      highlights: [
        'تحلیل عملکرد ناوگان با استفاده از SQL و داشبوردهای Apache Superset.',
        'به‌کارگیری تکنیک‌های خوشه‌بندی در Python برای تخصیص ناوگان و خودکارسازی گزارش‌ها و هشدارهای دوره‌ای.',
      ],
    },
    {
      id: 'data-science-lab-researcher',
      role: 'پژوهشگر آزمایشگاه علوم داده',
      organization: 'دانشگاه علم و صنعت ایران',
      location: 'تهران',
      period: 'فوریه – مه ۲۰۲۳',
      group: 'earlier',
      logoUrl: '/logos/iust.png',
      logoAlt: 'لوگوی دانشگاه علم و صنعت ایران',
      highlights: [
        'تحلیل مجموعه‌داده‌های پژوهشی با Python و روش‌های آماری؛ بررسی گزارش‌دهی با کمک مدل‌های زبانی بزرگ.',
      ],
    },
    {
      id: 'head-ta-programming',
      role: 'سردستیار آموزشی · برنامه‌نویسی',
      organization: 'دانشگاه علم و صنعت ایران',
      location: 'تهران',
      period: 'سپتامبر ۲۰۲۲ – ژانویه ۲۰۲۳',
      group: 'earlier',
      logoUrl: '/logos/iust.png',
      logoAlt: 'لوگوی دانشگاه علم و صنعت ایران',
      highlights: [
        'راهنمایی بیش از ۱۰۰ دانشجو در برنامه‌نویسی Python و طراحی الگوریتم؛ برگزاری جلسات مرور و ارزیابی تکالیف.',
      ],
    },
    {
      id: 'computer-vision-intern',
      role: 'کارآموز بینایی ماشین',
      organization: 'دانشگاه علم و صنعت ایران',
      location: 'تهران',
      period: 'تابستان ۲۰۲۲',
      group: 'earlier',
      logoUrl: '/logos/iust.png',
      logoAlt: 'لوگوی دانشگاه علم و صنعت ایران',
      highlights: [
        'توسعهٔ مدل‌های قطعه‌بندی تصویر (Segmentation) در PyTorch برای پژوهش‌های تصویربرداری پزشکی.',
      ],
    },
  ],
  projects: [
    {
      id: 'supportpilot-ai',
      title: 'SupportPilot AI',
      subtitle: 'ایجنت پشتیبانی همه‌کانالهٔ فارسی‌محور',
      category: 'featured',
      statusBadge: 'مبتنی بر متن‌باز · نمونهٔ اولیه پورتفولیو',
      icon: 'headset',
      description:
        'نمونهٔ اولیهٔ پشتیبانی مشتری برای RAG مبتنی بر قوانین، استعلام سفارش و صندوق پیام یکپارچهٔ وب، تلگرام و اینستاگرام با قابلیت ارجاع به اپراتور انسانی و جریان‌های کانال شبیه‌سازی‌شده.',
      tags: ['Agentic RAG', 'Tool Calling', 'نظارت انسانی'],
      caseStudy: {
        overview:
          'به‌عنوان یک نمونهٔ اولیهٔ مبتنی بر متن‌باز برای پشتیبانی مشتری فارسی‌محور طراحی شده است که پیام‌های شبیه‌سازی‌شدهٔ وب، تلگرام و اینستاگرام را در یک صف واحد با کمک اپراتور انسانی یکپارچه می‌کند.',
        architectureSteps: [
          'دریافت پیام‌های همه‌کاناله (جریان‌های شبیه‌سازی‌شدهٔ وب، تلگرام و اینستاگرام)',
          'بازیابی Agentic RAG مبتنی بر سیاست‌ها و قوانین پاسخ‌گویی',
          'فراخوانی ابزار ساختاریافته برای استعلام وضعیت سفارش',
          'دروازهٔ اطمینان و ارجاع کنترل‌شده به اپراتور انسانی',
        ],
        technicalHighlights: [
          'ساختار گفت‌وگوی فارسی‌محور و استناد پاسخ‌ها به سیاست‌های مشخص',
          'جداسازی لایهٔ بازیابی قوانین از فراخوانی ابزارهای تراکنشی استعلام سفارش',
          'مسیر صریح تحویل به اپراتور انسانی برای موارد مبهم یا حساس پشتیبانی',
        ],
        implementationStatus:
          'نمونهٔ اولیهٔ پورتفولیو مبتنی بر متن‌باز با جریان‌های کانال شبیه‌سازی‌شده؛ به‌عنوان سیستم پشتیبانی تجاری زنده راه‌اندازی نشده است.',
        diagramType: 'omnichannel',
      },
    },
    {
      id: 'datapilot-ai',
      title: 'DataPilot AI',
      subtitle: 'تحلیلگر داده و هوش تجاری ایجنتی',
      category: 'featured',
      statusBadge: 'مبتنی بر متن‌باز · نمونهٔ اولیه پورتفولیو',
      icon: 'database',
      description:
        'نمونهٔ اولیهٔ تحلیل داده به زبان طبیعی برای تبدیل متن به SQL آگاه از اسکیما، اعتبارسنجی کوئری‌های فقط-خواندنی، نمودارهای تعاملی و داده‌های مصنوعی خرده‌فروشی و لجستیک.',
      tags: ['Text-to-SQL', 'ایمنی SQL', 'هوش تجاری', 'ارزیابی'],
      caseStudy: {
        overview:
          'یک نمونهٔ اولیهٔ هوش تجاری ایجنتی مبتنی بر متن‌باز که کاوش به زبان طبیعی روی جداول مصنوعی خرده‌فروشی و لجستیک را با بررسی‌های صریح ایمنی SQL فقط-خواندنی ممکن می‌سازد.',
        architectureSteps: [
          'پرسش تحلیلی به زبان طبیعی',
          'تولید SQL آگاه از اسکیمای پایگاه داده',
          'لایهٔ محافظ و اعتبارسنجی کوئری‌های فقط-خواندنی (Read-Only)',
          'اجرا روی داده‌های مصنوعی خرده‌فروشی/لجستیک و نمایش نمودار تعاملی',
        ],
        technicalHighlights: [
          'تولید Text-to-SQL متکی بر اسکیما برای کاهش خطا و ستون‌های جعلی',
          'گام سخت‌گیرانهٔ اعتبارسنجی فقط-خواندنی پیش از اجرای کوئری‌های تولیدشده',
          'رویکرد ارزیابی ساختاریافته در کنار خروجی‌های بصری و تعاملی',
        ],
        implementationStatus:
          'نمونهٔ اولیهٔ پورتفولیو مبتنی بر متن‌باز، ارزیابی‌شده روی مجموعه‌داده‌های مصنوعی خرده‌فروشی و لجستیک.',
        diagramType: 'text-to-sql',
      },
    },
    {
      id: 'dasta',
      title: 'DASTA',
      subtitle: 'دستیار جلسات هوشمند با اولویت حریم خصوصی',
      category: 'featured',
      statusBadge: 'هوش مصنوعی محلی · نمونهٔ اولیه دسکتاپ',
      icon: 'mic',
      description:
        'نمونهٔ اولیهٔ دسکتاپ برای رونویسی و خلاصه‌سازی محلی جلسات و یکپارچه‌سازی تقویم و یادآورها بر پایهٔ پروتکل MCP.',
      tags: ['رونویسی محلی', 'خلاصه‌سازی', 'MCP'],
      caseStudy: {
        overview:
          'یک نمونهٔ اولیهٔ دسکتاپ مبتنی بر هوش مصنوعی محلی با اولویت حریم خصوصی، ساخته‌شده برای رونویسی و خلاصه‌سازی جلسات روی دستگاه کاربر همراه با اتصال استاندارد به تقویم و یادآورها از طریق پروتکل Model Context Protocol (MCP).',
        architectureSteps: [
          'ضبط صدای جلسه و رونویسی کاملاً محلی روی دستگاه',
          'خلاصه‌سازی با LLM محلی و استخراج موارد اقدام (Action Items)',
          'مرز ابزار استاندارد Model Context Protocol (MCP)',
          'جریان یکپارچه‌سازی با تقویم و یادآورها',
        ],
        technicalHighlights: [
          'معماری حافظ حریم خصوصی با پردازش و خلاصه‌سازی کاملاً محلی',
          'مرز ابزار استاندارد MCP برای جداسازی خلاصه‌سازی AI از کنش‌های تقویم و یادآور',
          'جریان کاری استخراج اقدام‌ها با بازبینی نهایی کاربر انسانی',
        ],
        implementationStatus:
          'نمونهٔ اولیهٔ دسکتاپ با هوش مصنوعی محلی؛ ساخته‌شده برای کاوش و ارزیابی جریان‌های کاری حافظ حریم خصوصی.',
        diagramType: 'local-mcp',
      },
    },
    {
      id: 'brain-tumor-decision-support',
      title: 'سامانهٔ کمک‌تصمیم تومور مغزی',
      subtitle: 'بازیابی دانش پزشکی با RAG و ایجنت',
      category: 'additional',
      statusBadge: 'پایان‌نامهٔ دانشگاهی',
      icon: 'brain',
      description:
        'کاوش و پیاده‌سازی RAG با پایگاه دانش اختصاصی و بازیابی هدایت‌شده توسط ایجنت برای پژوهش‌های تومور مغزی.',
      tags: ['RAG', 'بازیابی ایجنتی', 'پایان‌نامهٔ دانشگاهی'],
    },
    {
      id: 'client-care-email-automation',
      title: 'اتوماسیون ایمیل‌های پشتیبانی مشتریان',
      subtitle: 'دسته‌بندی، مسیریابی و پیش‌نویس پاسخ',
      category: 'additional',
      statusBadge: 'n8n / LLM',
      icon: 'mail',
      description:
        'توسعهٔ جریان دسته‌بندی ایمیل‌ها، مسیریابی هوشمند و تولید پیش‌نویس پاسخ‌های متنی برای بازبینی اپراتور انسانی.',
      tags: ['n8n', 'LLM', 'بازبینی انسانی'],
    },
    {
      id: 'fleet-allocation-optimization',
      title: 'بهینه‌سازی تخصیص ناوگان',
      subtitle: 'خوشه‌بندی عملیاتی و تحلیل پوشش مناطق',
      category: 'additional',
      statusBadge: 'Python / SQL',
      icon: 'map',
      description:
        'به‌کارگیری الگوریتم‌های خوشه‌بندی روی داده‌های عملیاتی برای تخصیص بهینهٔ ناوگان و تحلیل پوشش مناطق خدماتی.',
      tags: ['Python', 'SQL', 'خوشه‌بندی'],
    },
    {
      id: 'villaone',
      title: 'VillaOne',
      subtitle: 'مفهوم پلتفرم اقامتگاه و رزرو ویلا',
      category: 'prototype',
      statusBadge: 'پیش‌عرضه · هنوز راه‌اندازی نشده',
      isPreLaunch: true,
      icon: 'building',
      description: 'اجارهٔ ویلاهای لوکس و رزرو اقامتگاه‌های ویژه.',
      tags: ['نمونهٔ پیش‌عرضه', 'مفهوم محصول'],
    },
    {
      id: 'vetguard',
      title: 'VetGuard',
      subtitle: 'مفهوم پلتفرم خدمات حیوانات خانگی و دامپزشکی',
      category: 'prototype',
      statusBadge: 'پیش‌عرضه · هنوز راه‌اندازی نشده',
      isPreLaunch: true,
      icon: 'heart-pulse',
      description: 'خدمات حیوانات خانگی، خرید محصولات مرتبط و رزرو نوبت دامپزشکی.',
      tags: ['نمونهٔ پیش‌عرضه', 'مفهوم محصول'],
    },
    {
      id: 'varaq',
      title: 'Varaq',
      subtitle: 'مفهوم کتاب‌فروشی آنلاین دیجیتال',
      category: 'prototype',
      statusBadge: 'پیش‌عرضه · هنوز راه‌اندازی نشده',
      isPreLaunch: true,
      icon: 'book-open',
      description: 'کتاب‌فروشی آنلاین برای جست‌وجو، مرور و خرید کتاب.',
      tags: ['نمونهٔ پیش‌عرضه', 'مفهوم محصول'],
    },
  ],
  education: [
    {
      id: 'msc-ai',
      degree: 'کارشناسی ارشد هوش مصنوعی',
      institution: 'دانشگاه شهید بهشتی',
      period: '۲۰۲۵ – اکنون',
      status: 'In Progress',
      logoUrl: '/logos/sbu.png',
      logoAlt: 'لوگوی دانشگاه شهید بهشتی',
    },
    {
      id: 'bsc-ie',
      degree: 'کارشناسی مهندسی صنایع',
      institution: 'دانشگاه علم و صنعت ایران',
      period: '۲۰۲۰ – ۲۰۲۵',
      status: 'Completed',
      logoUrl: '/logos/iust.png',
      logoAlt: 'لوگوی دانشگاه علم و صنعت ایران',
    },
  ],
  research: [
    {
      id: 'knowledge-distillation-survey',
      title: 'Trends in Knowledge Distillation: A Survey on Reinforcement Learning and Beyond',
      details: 'نویسندهٔ همکار با دکتر بابک امیری',
      year: '۲۰۲۴',
      status: 'دست‌نوشتهٔ پژوهشی',
    },
  ],
  training: [
    {
      id: 'vanderbilt-ai-agents',
      title: 'تخصص توسعه‌دهندهٔ ایجنت‌های هوش مصنوعی (AI Agent Developer)',
      provider: 'دانشگاه وندربیلت / Coursera',
      logoUrl: '/logos/coursera.png',
      logoAlt: 'لوگوی Coursera',
    },
    {
      id: 'ibm-data-science',
      title: 'گواهینامهٔ حرفه‌ای علوم داده (IBM Data Science)',
      provider: 'IBM / Coursera',
      logoUrl: '/logos/coursera.png',
      logoAlt: 'لوگوی Coursera',
    },
    {
      id: 'deeplearning-ml',
      title: 'تخصص یادگیری ماشین (Machine Learning Specialization)',
      provider: 'DeepLearning.AI / Coursera',
      logoUrl: '/logos/coursera.png',
      logoAlt: 'لوگوی Coursera',
    },
  ],
  languages: [
    {
      name: 'فارسی',
      proficiency: 'زبان مادری',
    },
    {
      name: 'انگلیسی',
      proficiency: 'تسلط حرفه‌ای کاری',
    },
  ],
  suggestedQuestions: [
    'امیرحسین عنایتی کیست؟',
    'چه چیزی امیرحسین را به مهندس هوش مصنوعی توانمندی تبدیل می‌کند؟',
    'چه پروژه‌های هوش مصنوعی ساخته است؟',
    'چگونه از ایجنت‌های کدنویسی استفاده می‌کند؟',
    'تجربهٔ او در RAG و MCP چیست؟',
    'آیا امیرحسین برای نقش Applied AI مناسب است؟',
    'الان در حال یادگیری و کار روی چه حوزه‌هایی است؟',
  ],
};
