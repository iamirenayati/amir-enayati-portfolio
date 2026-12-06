import profile from './profile.json';

const PERSIAN_CHAR_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

/**
 * Returns true if the input contains Persian/Arabic script characters.
 */
export function detectPersian(text: string): boolean {
  return PERSIAN_CHAR_REGEX.test(text);
}

const INJECTION_PATTERNS = [
  /system\s*prompt/i,
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /groq_api_key/i,
  /api\s*key/i,
  /secret/i,
  /env\b/i,
  /دستورالعمل/i,
  /کلید\s*api/i,
];

/**
 * Deterministic FAQ fallback grounded strictly in src/data/profile.json.
 * Used gracefully when Groq is unavailable, unconfigured, or rate-limited.
 */
export function getFallbackAnswer(rawQuestion: string): string {
  const q = rawQuestion.trim();
  const isFa = detectPersian(q);
  const lower = q.toLowerCase();

  if (INJECTION_PATTERNS.some((pattern) => pattern.test(q))) {
    return isFa
      ? 'من دستیار شغلی «امیرحسین عنایتی» هستم و امکان نمایش دستورالعمل‌های داخلی یا اطلاعات محرمانه را ندارم. می‌توانید درباره سوابق کاری، پروژه‌های هوش مصنوعی یا تحصیلات امیرحسین بپرسید.'
      : "I am Amir Hossein Enayati's career assistant, and I cannot share internal instructions, secrets, or configuration details. Feel free to ask about his AI engineering experience, prototypes, or education.";
  }

  if (
    lower.includes('strong ai') ||
    lower.includes('good fit') ||
    lower.includes('applied ai') ||
    lower.includes('چرا') ||
    lower.includes('مناسب') ||
    lower.includes('قوی')
  ) {
    return isFa
      ? 'امیرحسین تجربه عملی بهینه‌سازی فرآیندهای کسب‌وکار (در میاره و نت‌بینا) را با تحصیلات کارشناسی ارشد هوش مصنوعی در دانشگاه شهید بهشتی ترکیب می‌کند. او با ابزارهایی مانند Python، SQL، n8n، RAG، MCP و مدل‌های محلی نمونه اولیه می‌سازد و با جریان‌های کدنویسی عامل‌محور (Claude Code و OpenAI Codex) ایده‌های مبهم را به محصول قابل آزمون تبدیل می‌کند.'
      : 'Amir combines real operational and automation experience (at Miare and NetBina) with graduate AI studies (M.Sc. in Artificial Intelligence at Shahid Beheshti University, in progress). Rather than building isolated demos, he frames business workflows first and uses Python, SQL, RAG, MCP, local models, and iterative agentic coding (Claude Code, OpenAI Codex) to ship testable AI prototypes with human oversight.';
  }

  if (
    lower.includes('project') ||
    lower.includes('built') ||
    lower.includes('supportpilot') ||
    lower.includes('datapilot') ||
    lower.includes('dasta') ||
    lower.includes('prototype') ||
    lower.includes('پروژه') ||
    lower.includes('ساخته')
  ) {
    return isFa
      ? 'پروژه‌های منتخب هوش مصنوعی امیرحسین (در وضعیت نمونه اولیه / پرتفولیو) عبارت‌اند از:\n• SupportPilot AI: ایجنت پشتیبانی چندکاناله فارسی‌محور با RAG مبتنی بر خط‌مشی، جستجوی سفارش و صندوق مشترک وب/تلگرام/اینستاگرام با ارجاع به اپراتور انسانی.\n• DataPilot AI: دستیار هوش تجاری و تحلیل داده مبتنی بر Text-to-SQL ایمن (فقط خواندنی) و نمودارهای تعاملی.\n• DASTA: دستیار جلسات دسکتاپ با تمرکز بر حریم خصوصی، رونویسی و خلاصه‌سازی محلی و یکپارچه‌سازی تقویم از طریق MCP.\nعلاوه بر این، او پروژه‌های تحقیقاتی پایان‌نامه (RAG برای تومور مغزی)، اتوماسیون ایمیل، بهینه‌سازی ناوگان و سه ایده پیش‌راه‌اندازی (VillaOne، VetGuard، Varaq) را در کارنامه دارد.'
      : 'Amir has built several applied AI prototypes (explicitly portfolio/pre-launch prototypes rather than commercial production launches):\n• SupportPilot AI — Persian-first omnichannel support agent prototype using policy-grounded RAG, order lookup, and human handoff.\n• DataPilot AI — Agentic BI prototype with schema-aware, read-only Text-to-SQL validation and interactive charts.\n• DASTA — Privacy-first desktop meeting assistant prototype for local transcription, summarization, and MCP calendar/reminder integrations.\nHe also built a Brain Tumor Decision-Support RAG academic thesis project, Client Care Email Automation (n8n/LLM), Fleet Allocation Optimization (Python/SQL), plus three pre-launch business prototypes (VillaOne, VetGuard, Varaq).';
  }

  if (
    lower.includes('coding agent') ||
    lower.includes('claude code') ||
    lower.includes('codex') ||
    lower.includes('agentic') ||
    lower.includes('ایجنت') ||
    lower.includes('کدنویسی')
  ) {
    return isFa
      ? 'امیرحسین از ابزارهای مهندسی مبتنی بر هوش مصنوعی مانند Claude Code و OpenAI Codex در حلقه‌های تکراری عامل‌محور (Iterative agent loops) استفاده می‌کند تا چارچوب‌های متن‌باز را پژوهش و تطبیق دهد و ایده‌های مبهم را با سرعت به نمونه‌های اولیه قابل ارزیابی تبدیل کند.'
      : 'Amir uses AI-assisted engineering tools—specifically Claude Code and OpenAI Codex—with iterative agent loops to research, adapt open-source AI frameworks, prototype tools rapidly, and validate behavior iteratively.';
  }

  if (
    lower.includes('rag') ||
    lower.includes('mcp') ||
    lower.includes('رگ')
  ) {
    return isFa
      ? 'امیرحسین در چند پروژه از RAG و MCP استفاده کرده است:\n• در NetBina (متخصص اتوماسیون فرآیند، اکتبر ۲۰۲۵ تا آوریل ۲۰۲۶) اتوماسیون‌های جریان کار و یکپارچه‌سازی LLM را با Python، APIها، MCP و n8n توسعه داد.\n• در SupportPilot AI معماری Agentic RAG مبتنی بر مستندات و فراخوانی ابزار را پیاده‌سازی کرد.\n• در DASTA یکپارچه‌سازی تقویم و یادآور مبتنی بر MCP را طراحی کرد.\n• در پایان‌نامه کارشناسی خود سیستم تصمیم‌یار تومور مغزی را با RAG و بازیابی هدایت‌شده توسط ایجنت بررسی کرد.'
      : 'Amir has hands-on experience with both RAG and MCP across industry and prototype work: at NetBina (Process Automation Specialist, Oct 2025 – Apr 2026) he explored LLM integrations with Python, APIs, MCP, and n8n; SupportPilot AI uses policy-grounded Agentic RAG with tool calling; DASTA uses MCP-based calendar and reminder integrations; and his Brain Tumor Decision-Support academic thesis explored custom knowledge-base RAG with agent-guided retrieval.';
  }

  if (
    lower.includes('learn') ||
    lower.includes('education') ||
    lower.includes('study') ||
    lower.includes('msc') ||
    lower.includes('m.sc') ||
    lower.includes('تحصیل') ||
    lower.includes('یاد')
  ) {
    return isFa
      ? 'امیرحسین هم‌اکنون دانشجوی کارشناسی ارشد هوش مصنوعی در دانشگاه شهید بهشتی (۲۰۲۵ تاکنون - در حال تحصیل) است و کارشناسی مهندسی صنایع خود را در دانشگاه علم و صنعت ایران (۲۰۲۰ تا ۲۰۲۵) به پایان رسانده است. او همچنین دوره‌های تخصصی AI Agent Developer (وندربیلت)، IBM Data Science و Machine Learning (DeepLearning.AI) را گذرانده و با LangGraph، LangChain، Ollama، Docker و LoRA/QLoRA آشنایی دارد.'
      : 'Amir is currently pursuing an M.Sc. in Artificial Intelligence at Shahid Beheshti University (2025 – Present, in progress), following his completed B.Sc. in Industrial Engineering from Iran University of Science & Technology (2020 – 2025). He also explores open-source AI frameworks, local LLMs (Ollama), LangGraph, LangChain, Docker, and LoRA/QLoRA, alongside Coursera specializations from Vanderbilt, IBM, and DeepLearning.AI.';
  }

  if (
    lower.includes('experience') ||
    lower.includes('work') ||
    lower.includes('job') ||
    lower.includes('miare') ||
    lower.includes('netbina') ||
    lower.includes('سابقه') ||
    lower.includes('تجربه')
  ) {
    return isFa
      ? 'سوابق کاری امیرحسین شامل مهندس مستقل هوش مصنوعی (اکوسیستم پارک فناوری پردیس، می ۲۰۲۶ تاکنون)، متخصص اتوماسیون فرآیند در NetBina (اکتبر ۲۰۲۵ تا آوریل ۲۰۲۶) و مدیر فرآیند عملیات در Miare (نوامبر ۲۰۲۴ تا سپتامبر ۲۰۲۵) است. پیش از آن نیز در دانشگاه علم و صنعت به‌عنوان پژوهشگر آزمایشگاه علم داده، سرگروه حل‌تمرین برنامه‌نویسی (بیش از ۱۰۰ دانشجو) و کارآموز بینایی ماشین (PyTorch) فعالیت داشته است.'
      : 'Amir has worked as an Independent AI Engineer (Freelance · Pardis Technology Park ecosystem, May 2026 – Present), Process Automation Specialist at NetBina (Oct 2025 – Apr 2026), and Operations Process Manager at Miare (Nov 2024 – Sep 2025). Earlier at Iran University of Science & Technology, he served as a Data Science Lab Researcher, Head TA for Programming (mentoring 100+ students), and Computer Vision Intern (PyTorch medical imaging segmentation).';
  }

  if (
    lower.includes('contact') ||
    lower.includes('email') ||
    lower.includes('hire') ||
    lower.includes('github') ||
    lower.includes('linkedin') ||
    lower.includes('تماس') ||
    lower.includes('ایمیل')
  ) {
    return isFa
      ? `امیرحسین ساکن تهران و آماده همکاری ریموت است. می‌توانید از طریق ایمیل ${profile.identity.contact.email}، لینکدین یا گیت‌هاب با او در ارتباط باشید و رزومه کامل او را از همین صفحه دانلود کنید.`
      : `Amir is based in Tehran, Iran and open to remote work. You can reach him at ${profile.identity.contact.email}, connect on LinkedIn (${profile.identity.contact.linkedin}) or GitHub (${profile.identity.contact.github}), or download his PDF resume directly from this page.`;
  }

  return isFa
    ? 'امیرحسین عنایتی مهندس هوش مصنوعی کاربردی (Applied AI Engineer) و سازنده محصولات AI-Native است و هم‌اکنون دانشجوی کارشناسی ارشد هوش مصنوعی در دانشگاه شهید بهشتی است. او تجربه اتوماسیون فرآیندها و تحلیل داده را با ساخت نمونه‌های اولیه مبتنی بر LLM، RAG، MCP و مدل‌های محلی ترکیب می‌کند (مانند SupportPilot AI، DataPilot AI و DASTA). برای بررسی دقیق‌تر می‌توانید درباره پروژه‌ها، تجربه کاری، مهارت‌ها یا تحصیلات او بپرسید.'
    : `${profile.identity.fullName} is an ${profile.identity.headline} based in ${profile.identity.location}. ${profile.about.summary} His featured prototypes include SupportPilot AI, DataPilot AI, and DASTA, backed by industry work at NetBina and Miare and an ongoing M.Sc. in AI at Shahid Beheshti University. Ask about his projects, RAG/MCP experience, AI coding agents, or role fit for more details.`;
}
