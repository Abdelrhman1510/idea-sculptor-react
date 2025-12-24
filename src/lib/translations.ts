export const translations = {
  en: {
    // Badge
    badgeText: "AI-Powered Prompt Refinement",

    // Headline
    headline1: "Turn your rough website idea into a",
    headline2: "clear, build-ready prompt",

    // Subheader
    subheader: "Write what's in your head. We'll shape it into something a builder can actually work with.",

    // Input placeholder
    inputPlaceholder:
      "Describe your website idea... e.g., 'A landing page for a SaaS product that helps teams collaborate on documents'",

    // Button
    improveButton: "Improve my idea",
    improving: "Improving...",

    // Result
    improvedPrompt: "Improved Prompt",
    copyButton: "Copy",
    copied: "Copied!",
    improvingYourIdea: "Improving your idea...",

    // Toast messages
    emptyIdea: "Empty idea",
    emptyIdeaDescription: "Write what's on your mind and we'll help shape it.",
    unableToImprove: "Unable to improve your idea",
    failedToProcess: "Failed to process your idea. Please try again.",
    checkConnection: "Failed to process your idea. Please check your connection and try again.",
    noImprovedPrompt: "No improved prompt received from server.",

    // Language selector
    language: "Language",
  },
  ar: {
    // Badge
    badgeText: "تحسين موجز مدعوم بالذكاء الاصطناعي",

    // Headline
    headline1: "حول فكرتك الخام للموقع الإلكتروني إلى",
    headline2: "موجز واضح وجاهز للبناء",

    // Subheader
    subheader: "اكتب ما يدور في ذهنك. سنحوله إلى شيء يمكن للمُنشئ العمل معه بالفعل.",

    // Input placeholder
    inputPlaceholder:
      "صف فكرة موقعك الإلكتروني... على سبيل المثال، 'صفحة هبوط لمنتج SaaS يساعد الفرق على التعاون على المستندات'",

    // Button
    improveButton: "تحسين فكرتي",
    improving: "جاري التحسين...",

    // Result
    improvedPrompt: "الموجز المحسّن",
    copyButton: "نسخ",
    copied: "تم النسخ!",
    improvingYourIdea: "جاري تحسين فكرتك...",

    // Toast messages
    emptyIdea: "فكرة فارغة",
    emptyIdeaDescription: "اكتب ما يدور في ذهنك وسنساعدك في تحسينها.",
    unableToImprove: "غير قادر على تحسين فكرتك",
    failedToProcess: "فشل في معالجة فكرتك. يرجى المحاولة مرة أخرى.",
    checkConnection: "فشل في معالجة فكرتك. يرجى التحقق من الاتصال والمحاولة مرة أخرى.",
    noImprovedPrompt: "لم يتم استقبال موجز محسّن من الخادم.",

    // Language selector
    language: "اللغة",
  },
};

export type Language = "en" | "ar";
export type TranslationKey = keyof typeof translations.en;

export function getTranslation(lang: Language, key: TranslationKey): string {
  return translations[lang][key] || translations.en[key];
}
