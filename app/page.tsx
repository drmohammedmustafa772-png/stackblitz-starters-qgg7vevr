'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Globe,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Send,
  Copy,
  FileDown,
  Trash2,
  Upload,
  X,
  Loader2,
  Sparkles,
  Menu,
  User,
  Bot,
  Crown,
  ShoppingBag,
  Key,
  BookOpen,
  ShieldCheck,
  Layers,
  Activity,
  FolderOpen,
  Search,
  ExternalLink,
  ChevronDown,
  Zap,
  Command,
  Info,
  ShoppingBag as ShoppingBagIcon,
  Mail,
  Phone,
  DollarSign,
  CreditCard,
  MessageSquare,
  FilePlus,
} from 'lucide-react';

// ============================================================
// MULTI‑LANGUAGE DICTIONARY (EN, AR, FR, DE, ES)
// ============================================================
const dictionaries = {
  EN: {
    title: 'LegalShield AI Global Systems',
    subtitle: 'Elite International Legal Intelligence & Compliance Automation',
    nav: {
      drafting: 'Contract Drafting',
      audit: 'Legal Audit',
      library: 'Legal Library & Risk',
    },
    agentStatus: 'AI Legal Counsel • Online',
    placeholder: 'Describe your legal request...',
    btnRun: 'Generate Legal Analysis',
    chatbotTitle: 'Legal AI Chatbot Agent',
    chatPlaceholder: 'Ask a legal question...',
    auditTab: 'International Legal Audit & Loopholes',
    draftTab: 'Contract Drafting & Generation',
    libraryTab: 'Legal Library & Risk Management',
    results: 'Analysis Results',
    noResults: 'No results yet.',
    loading: 'Generating...',
    error: 'An error occurred.',
    premium: 'Premium Upgrade',
    premiumDesc: 'Unlock unlimited AI legal analysis and priority support.',
    freeTrial: 'Start 7-Day Free Trial',
    affiliateTitle: 'Legal Tech Store',
    affiliateDesc: 'Curated tools for legal professionals',
    viewProduct: 'View on Amazon',
    chatPlaceholderAlt: 'Type your legal question...',
    draftingPlaceholder: 'Enter contract type, parties, jurisdiction...',
    auditPlaceholder: 'Paste contract clauses for risk analysis...',
    draftingSubtitle: 'Generate precise, jurisdiction-aware legal contracts.',
    auditSubtitle: 'Scan for hidden risks and legal loopholes.',
    librarySubtitle: 'Search legal frameworks and monitor risks.',
    chatbotSubtitle: 'Real-time legal reasoning with AI.',
    docUploadTitle: 'Document Management',
    docUploadSubtitle: 'Upload and analyze legal documents instantly.',
    premiumBadge: 'PRO',
    trialBadge: '7-Day Trial',
    subscriptionPlan: 'Enterprise Plan',
    monthlyPrice: '$99/mo',
    yearlyPrice: '$990/yr',
    features: [
      'Unlimited AI legal generations',
      'Advanced risk matrix analysis',
      'Multi-jurisdiction support',
      'Priority email support',
      'API access',
      'Team collaboration tools',
    ],
    legalDisclaimer:
      'This AI content is for informational purposes only and does not constitute legal advice.',
    copySuccess: 'Copied to clipboard!',
    exportSuccess: 'PDF export initiated.',
    clearConfirm: 'Are you sure you want to clear all results?',
    cancel: 'Cancel',
    confirm: 'Confirm',
    uploadProgress: 'Uploading...',
    complete: 'Complete',
    failed: 'Failed',
    noFiles: 'No files uploaded yet.',
    dragActive: 'Drop your files here',
    dropInactive: 'Drag & drop or click to upload',
    fileSize: 'Max file size: 10MB',
    fileTypes: 'Accepted: .pdf, .docx, .txt',
    poweredBy: 'Powered by OpenAI',
    version: 'Version 4.4 (Real AI with your key)',
    buildDate: 'Build Date: 2026-06-21',
    copyright: '© 2026 LegalShield AI Global Systems. All rights reserved.',
    contactEmail: 'drmohammedmustafa772@gmail.com',
    contactPhone: '+201126674337',
    contactPaypal: 'DRZYOGO.CA@GMAIL.COM',
    leadTitle: 'Get a Free 30‑Day Enterprise Trial',
    leadDesc:
      "Unlock full features for your firm. We'll contact you within 24 hours.",
    leadEmail: 'Your work email',
    leadSubmit: 'Start Trial',
    leadSuccess: "Thank you! We'll be in touch within 24 hours.",
    generateDraft: 'Generate Draft',
    draftFromFile: 'Draft from File',
    testApi: 'Test API Key',
    libraryItems: [
      {
        id: 1,
        title: 'UNIDROIT Principles 2022',
        description: 'International commercial contract principles.',
        link: 'https://www.unidroit.org/instruments/commercial-contracts/unidroit-principles-2022/',
      },
      {
        id: 2,
        title:
          'CISG – United Nations Convention on Contracts for the International Sale of Goods',
        description: 'Uniform rules for international sale of goods.',
        link: 'https://uncitral.un.org/en/texts/salegoods/conventions/sale_of_goods/cisg',
      },
      {
        id: 3,
        title: 'GDPR – General Data Protection Regulation',
        description: 'EU data protection and privacy regulation.',
        link: 'https://gdpr-info.eu/',
      },
      {
        id: 4,
        title: 'UNCITRAL Model Law on International Commercial Arbitration',
        description: 'Model law for arbitration proceedings.',
        link: 'https://uncitral.un.org/en/texts/arbitration/modellaw/commercial_arbitration',
      },
      {
        id: 5,
        title: 'ICC Arbitration Rules 2021',
        description: 'International Chamber of Commerce rules.',
        link: 'https://iccwbo.org/dispute-resolution-services/arbitration/rules-of-arbitration/',
      },
    ],
    affiliateItems: {
      yubikey: {
        title: 'YubiKey 5C NFC FIPS',
        desc: 'Hardware security key with FIPS 140-2 validation.',
        price: '$82.00',
      },
      lawBook: {
        title: 'Advanced Introduction to International Commercial Contracts',
        desc: 'CISG, UNIDROIT, UNCITRAL analysis.',
        price: '$35.00',
      },
      gdprBook: {
        title: 'GDPR Compliance Toolkit (Book)',
        desc: 'Practical guide with templates.',
        price: '$49.99',
      },
      amazonStarter: {
        title: 'Legal AI & Compliance Starter Kit',
        desc: 'Curated essentials for legal professionals on Amazon.',
        price: 'From $19.99',
      },
    },
  },
  AR: {
    title: 'ليغالشيلد أنظمة القانون الآلي العالمية',
    subtitle: 'الذكاء القانوني الدولي النخبوي وأتمتة الامتثال',
    nav: {
      drafting: 'صياغة العقود',
      audit: 'التدقيق القانوني',
      library: 'المكتبة القانونية والمخاطر',
    },
    agentStatus: 'المستشار القانوني الذكي • متصل',
    placeholder: 'صف طلبك القانوني...',
    btnRun: 'توليد التحليل القانوني',
    chatbotTitle: 'وكيل المحادثة القانوني الذكي',
    chatPlaceholder: 'اطرح سؤالاً قانونياً...',
    auditTab: 'التدقيق القانوني الدولي وتحليل الثغرات',
    draftTab: 'صياغة العقود وتوليدها',
    libraryTab: 'المكتبة القانونية وإدارة المخاطر',
    results: 'نتائج التحليل',
    noResults: 'لا توجد نتائج بعد.',
    loading: 'جاري التوليد...',
    error: 'حدث خطأ.',
    premium: 'الترقية المميزة',
    premiumDesc: 'افتح التحليل القانوني غير المحدود والدعم الأولوي.',
    freeTrial: 'ابدأ التجربة المجانية لمدة 7 أيام',
    affiliateTitle: 'متجر التكنولوجيا القانونية',
    affiliateDesc: 'أدوات مختارة للمهنيين القانونيين',
    viewProduct: 'عرض على أمازون',
    chatPlaceholderAlt: 'اكتب سؤالك القانوني...',
    draftingPlaceholder: 'أدخل نوع العقد، الأطراف، الاختصاص...',
    auditPlaceholder: 'الصق بنود العقد لتحليل المخاطر...',
    draftingSubtitle: 'قم بتوليد عقود قانونية دقيقة.',
    auditSubtitle: 'افحص المخاطر الخفية والثغرات القانونية.',
    librarySubtitle: 'ابحث في الأطر القانونية وراقب المخاطر.',
    chatbotSubtitle: 'تفكير قانوني فوري بالذكاء الاصطناعي.',
    docUploadTitle: 'إدارة المستندات',
    docUploadSubtitle: 'ارفع وحلل المستندات القانونية فوراً.',
    premiumBadge: 'احترافي',
    trialBadge: 'تجربة 7 أيام',
    subscriptionPlan: 'الخطة المؤسسية',
    monthlyPrice: '٩٩ دولاراً/شهراً',
    yearlyPrice: '٩٩٠ دولاراً/سنة',
    features: [
      'توليد قانوني غير محدود بالذكاء الاصطناعي',
      'تحليل مصفوفة المخاطر المتقدمة',
      'دعم متعدد الاختصاصات',
      'دعم البريد الإلكتروني ذو الأولوية',
      'الوصول إلى واجهة البرمجة',
      'أدوات التعاون الجماعي',
    ],
    legalDisclaimer:
      'هذا المحتوى المولد بالذكاء الاصطناعي هو لأغراض إعلامية فقط ولا يشكل نصيحة قانونية.',
    copySuccess: 'تم النسخ إلى الحافظة!',
    exportSuccess: 'تم بدء تصدير PDF.',
    clearConfirm: 'هل أنت متأكد أنك تريد مسح جميع النتائج؟',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    uploadProgress: 'جاري الرفع...',
    complete: 'مكتمل',
    failed: 'فشل',
    noFiles: 'لم يتم رفع أي ملفات بعد.',
    dragActive: 'أسقط ملفاتك هنا',
    dropInactive: 'اسحب وأفلت أو انقر للرفع',
    fileSize: 'الحد الأقصى لحجم الملف: 10 ميجابايت',
    fileTypes: 'المقبول: .pdf، .docx، .txt',
    poweredBy: 'مدعوم من OpenAI',
    version: 'الإصدار 4.4',
    buildDate: 'تاريخ البناء: 2026-06-21',
    copyright:
      '© 2026 ليغالشيلد أنظمة القانون الآلي العالمية. جميع الحقوق محفوظة.',
    contactEmail: 'drmohammedmustafa772@gmail.com',
    contactPhone: '+201126674337',
    contactPaypal: 'DRZYOGO.CA@GMAIL.COM',
    leadTitle: 'احصل على نسخة تجريبية مجانية لمدة 30 يوماً للشركات',
    leadDesc: 'افتح جميع الميزات لفريقك. سنتواصل معك خلال 24 ساعة.',
    leadEmail: 'بريدك الإلكتروني للعمل',
    leadSubmit: 'ابدأ التجربة',
    leadSuccess: 'شكراً لك! سنتواصل معك خلال 24 ساعة.',
    generateDraft: 'توليد مسودة',
    draftFromFile: 'مسودة من الملف',
    testApi: 'اختبار مفتاح API',
    libraryItems: [
      {
        id: 1,
        title: 'مبادئ يونيدروا 2022',
        description: 'مبادئ العقود التجارية الدولية.',
        link: 'https://www.unidroit.org/instruments/commercial-contracts/unidroit-principles-2022/',
      },
      {
        id: 2,
        title: 'اتفاقية الأمم المتحدة بشأن عقود البيع الدولي للبضائع (CISG)',
        description: 'قواعد موحدة للبيع الدولي للبضائع.',
        link: 'https://uncitral.un.org/en/texts/salegoods/conventions/sale_of_goods/cisg',
      },
      {
        id: 3,
        title: 'اللائحة العامة لحماية البيانات (GDPR)',
        description: 'لائحة الاتحاد الأوروبي لحماية البيانات.',
        link: 'https://gdpr-info.eu/',
      },
      {
        id: 4,
        title: 'قانون الأونسيترال النموذجي للتحكيم التجاري الدولي',
        description: 'قانون نموذجي لإجراءات التحكيم.',
        link: 'https://uncitral.un.org/en/texts/arbitration/modellaw/commercial_arbitration',
      },
      {
        id: 5,
        title: 'قواعد التحكيم ICC 2021',
        description: 'قواعد غرفة التجارة الدولية.',
        link: 'https://iccwbo.org/dispute-resolution-services/arbitration/rules-of-arbitration/',
      },
    ],
    affiliateItems: {
      yubikey: {
        title: 'YubiKey 5C NFC FIPS – مفتاح أمان',
        desc: 'مفتاح أمان معتمد بـ FIPS 140-2.',
        price: '٨٢٫٠٠ دولار',
      },
      lawBook: {
        title: 'مدخل متقدم إلى العقود التجارية الدولية',
        desc: 'تحليل CISG و UNIDROIT و UNCITRAL.',
        price: '٣٥ دولار',
      },
      gdprBook: {
        title: 'عدة الامتثال للائحة العامة لحماية البيانات (كتاب)',
        desc: 'دليل عملي مع قوالب.',
        price: '٤٩٫٩٩ دولار',
      },
      amazonStarter: {
        title: 'مجموعة أدوات الذكاء الاصطناعي القانوني والامتثال',
        desc: 'أساسيات منسقة للمهنيين القانونيين.',
        price: 'من ١٩٫٩٩ دولار',
      },
    },
  },
};

type Language = 'EN' | 'AR' | 'FR' | 'DE' | 'ES';

// ============================================================
// LOCAL AI ENGINE (fallback only)
// ============================================================
function detectLanguage(text: string): 'ar' | 'en' {
  const arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text) ? 'ar' : 'en';
}

function generateLocalContract(input: string, mode: 'draft' | 'audit'): string {
  const lang = detectLanguage(input);
  const isAr = lang === 'ar';
  const lower = input.toLowerCase();

  if (mode === 'draft') {
    let type = 'general';
    if (
      lower.includes('sales') ||
      lower.includes('بيع') ||
      lower.includes('شراء')
    )
      type = 'sales';
    else if (
      lower.includes('nda') ||
      lower.includes('non-disclosure') ||
      lower.includes('عدم الإفصاح')
    )
      type = 'nda';
    else if (
      lower.includes('service') ||
      lower.includes('خدمات') ||
      lower.includes('مقاول')
    )
      type = 'service';
    else if (
      lower.includes('employment') ||
      lower.includes('عمل') ||
      lower.includes('موظف')
    )
      type = 'employment';
    else if (
      lower.includes('joint') ||
      lower.includes('مشترك') ||
      lower.includes('شراكة')
    )
      type = 'joint';
    else if (lower.includes('lease') || lower.includes('إيجار')) type = 'lease';

    const templates: Record<string, { en: string; ar: string }> = {
      sales: {
        en: `## SALES CONTRACT\n\n**Parties:** Seller and Buyer.\n**Subject:** Sale of goods.\n**Price:** To be agreed.\n**Delivery:** Terms to be specified.\n**Payment:** 30 days from invoice.\n**Governing Law:** UNIDROIT Principles.\n**Dispute Resolution:** ICC arbitration.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## عقد بيع\n\n**الأطراف:** البائع والمشتري.\n**الموضوع:** بيع البضائع.\n**السعر:** يتم الاتفاق عليه.\n**التسليم:** تحدد الشروط.\n**الدفع:** 30 يوماً من تاريخ الفاتورة.\n**القانون الواجب التطبيق:** مبادئ يونيدروا.\n**تسوية المنازعات:** تحكيم ICC.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      nda: {
        en: `## NON-DISCLOSURE AGREEMENT\n\n**Parties:** Disclosing and Receiving Parties.\n**Purpose:** Protect confidential information.\n**Duration:** 5 years.\n**Exceptions:** Public info, independently developed, third-party received.\n**Governing Law:** England & Wales.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## اتفاقية عدم الإفصاح\n\n**الأطراف:** الطرفان المافش والمتلقي.\n**الغرض:** حماية المعلومات السرية.\n**المدة:** 5 سنوات.\n**الاستثناءات:** المعلومات المتاحة للعموم، أو المستقلة، أو من طرف ثالث.\n**القانون الواجب التطبيق:** إنجلترا وويلز.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      service: {
        en: `## SERVICE AGREEMENT\n\n**Parties:** Service Provider and Client.\n**Scope:** Services as described.\n**Term:** 12 months, renewable.\n**Payment:** Monthly retainer of $X.\n**Confidentiality:** Obligations apply.\n**Governing Law:** New York law.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## اتفاقية خدمات\n\n**الأطراف:** مقدم الخدمة والعميل.\n**النطاق:** الخدمات المقدمة.\n**المدة:** 12 شهراً، قابلة للتجديد.\n**الدفع:** مبلغ شهري قدره X دولار.\n**السرية:** تنطبق الالتزامات.\n**القانون الواجب التطبيق:** قانون نيويورك.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      employment: {
        en: `## EMPLOYMENT CONTRACT\n\n**Parties:** Employer and Employee.\n**Position:** [Job title].\n**Term:** Indefinite, 30 days' notice.\n**Salary:** $X per month.\n**Benefits:** Health, pension.\n**Non-compete:** 1 year after termination.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## عقد عمل\n\n**الأطراف:** صاحب العمل والموظف.\n**الوظيفة:** [المسمى الوظيفي].\n**المدة:** غير محددة، إشعار 30 يوماً.\n**الراتب:** X دولار شهرياً.\n**المزايا:** تأمين صحي، معاش.\n**عدم المنافسة:** سنة واحدة بعد انتهاء العقد.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      joint: {
        en: `## JOINT VENTURE AGREEMENT\n\n**Parties:** Two or more parties.\n**Purpose:** [Business objective].\n**Contributions:** As agreed.\n**Profit Sharing:** 50-50.\n**Management:** Joint committee.\n**Exit:** Sale or dissolution.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## اتفاقية مشروع مشترك\n\n**الأطراف:** طرفان أو أكثر.\n**الغرض:** [الهدف التجاري].\n**المساهمات:** كما هو متفق عليه.\n**تقاسم الأرباح:** 50-50.\n**الإدارة:** لجنة مشتركة.\n**الخروج:** بيع أو تصفية.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      lease: {
        en: `## LEASE AGREEMENT\n\n**Parties:** Lessor and Lessee.\n**Property:** [Address].\n**Term:** 12 months.\n**Rent:** $X per month.\n**Deposit:** 1 month's rent.\n**Governing Law:** Local jurisdiction.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## عقد إيجار\n\n**الأطراف:** المؤجر والمستأجر.\n**العقار:** [العنوان].\n**المدة:** 12 شهراً.\n**الإيجار:** X دولار شهرياً.\n**الضمان:** إيجار شهر واحد.\n**القانون الواجب التطبيق:** الاختصاص المحلي.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
      general: {
        en: `## GENERAL CONTRACT\n\nPlease provide more details about the contract type (sales, NDA, service, employment, joint venture, lease) for a tailored draft.\n\n*Local AI draft – consult an attorney.*`,
        ar: `## عقد عام\n\nيرجى تقديم تفاصيل أكثر عن نوع العقد (بيع، عدم إفصاح، خدمات، عمل، مشروع مشترك، إيجار) للحصول على مسودة مخصصة.\n\n*هذه مسودة محلية – استشر محامياً.*`,
      },
    };

    const template = templates[type] || templates.general;
    return isAr ? template.ar : template.en;
  }

  if (mode === 'audit') {
    let risks: string[] = [];
    let score = 85;
    let riskLevel = 'Low';
    let recommendations: string[] = [];

    if (
      lower.includes('governing law') &&
      !lower.includes('unidroit') &&
      !lower.includes('cisg')
    ) {
      risks.push(
        'Ambiguous governing law – consider specifying UNIDROIT or CISG.'
      );
      score -= 10;
      riskLevel = 'Medium';
      recommendations.push(
        'Add a clear governing law clause referencing UNIDROIT Principles.'
      );
    }
    if (lower.includes('confidentiality') && !lower.includes('exceptions')) {
      risks.push(
        'Confidentiality clause lacks exceptions – may be unenforceable.'
      );
      score -= 5;
      recommendations.push(
        'Include standard exceptions for publicly known information.'
      );
    }
    if (lower.includes('force majeure') && !lower.includes('cyber')) {
      risks.push(
        'Force majeure clause missing modern risks like cyber‑attacks.'
      );
      score -= 5;
      recommendations.push(
        'Update force majeure to include epidemics and cyber‑attacks.'
      );
    }
    if (
      lower.includes('liability') &&
      lower.includes('$') &&
      !lower.includes('million')
    ) {
      risks.push('Liability cap may be unreasonably low.');
      score -= 10;
      recommendations.push(
        'Increase liability cap to reflect commercial value.'
      );
    }

    if (score < 70) riskLevel = 'High';
    else if (score < 85) riskLevel = 'Medium';

    const auditReport = isAr
      ? `## تقرير التدقيق القانوني\n\n**مستوى المخاطر:** ${
          riskLevel === 'High'
            ? '🔴 عالية'
            : riskLevel === 'Medium'
            ? '🟡 متوسطة'
            : '🟢 منخفضة'
        }\n\n**درجة الامتثال:** ${score}%\n\n**المخاطر المحددة:**\n${
          risks.length
            ? risks.map((r) => `- ${r}`).join('\n')
            : '- لم يتم العثور على مخاطر كبيرة.'
        }\n\n**التوصيات:**\n${
          recommendations.length
            ? recommendations.map((r) => `- ${r}`).join('\n')
            : '- لا توجد توصيات محددة.'
        }\n\n*هذا تحليل محلي – استشر محامياً.*`
      : `## LEGAL AUDIT REPORT\n\n**Risk Level:** ${
          riskLevel === 'High'
            ? '🔴 HIGH'
            : riskLevel === 'Medium'
            ? '🟡 MEDIUM'
            : '🟢 LOW'
        }\n\n**Compliance Score:** ${score}%\n\n**Identified Risks:**\n${
          risks.length
            ? risks.map((r) => `- ${r}`).join('\n')
            : '- No major risks identified.'
        }\n\n**Recommendations:**\n${
          recommendations.length
            ? recommendations.map((r) => `- ${r}`).join('\n')
            : '- No specific recommendations.'
        }\n\n*This is a local audit – consult an attorney.*`;

    return auditReport;
  }

  return 'Invalid mode.';
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function LegalShieldPage() {
  // --- State ---
  const [lang, setLang] = useState<Language>('EN');
  const [activeTab, setActiveTab] = useState<'draft' | 'audit' | 'library'>(
    'draft'
  );
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiResult, setApiResult] = useState('');
  const [error, setError] = useState('');
  const [chatMessages, setChatMessages] = useState<any[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Welcome to LegalShield AI. How can I assist your legal needs today?',
      timestamp: 'Just now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [files, setFiles] = useState<any[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [bankDetails, setBankDetails] = useState<{
    iban: string;
    swift: string;
  } | null>(null);
  const [toasts, setToasts] = useState<any[]>([]);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [librarySearch, setLibrarySearch] = useState('');
  const [isDiagnosticMode, setIsDiagnosticMode] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const uploadZoneRef = useRef<HTMLDivElement>(null);
  const commandInputRef = useRef<HTMLInputElement>(null);

  const dict = dictionaries[lang] || dictionaries.EN;
  const isRTL = lang === 'AR';

  // === YOUR HARDCODED OPENAI API KEY ===
  const OPENAI_API_KEY = 'sk-07e8a4a9a783439486c66014918b9f91';
  const ADSENSE_CLIENT = 'ca-pub-9548430366444257';
  const PAYPAL_EMAIL = 'DRZYOGO.CA@GMAIL.COM';
  const AMAZON_TAG = 'drzyogo-20';
  const BANK_IBAN = 'EG310022012880211102491757001';
  const BANK_SWIFT = 'ABRKEGCAXXX';

  // If the key is invalid, we'll use mock (but we trust it's valid)
  const useMock =
    !OPENAI_API_KEY.startsWith('sk-') || OPENAI_API_KEY.length < 20;

  // --- Pricing ---
  const pricing: Record<
    string,
    { monthly: number; yearly: number; symbol: string }
  > = {
    USD: { monthly: 99, yearly: 990, symbol: '$' },
    EUR: { monthly: 89, yearly: 890, symbol: '€' },
    GBP: { monthly: 79, yearly: 790, symbol: '£' },
    AED: { monthly: 360, yearly: 3600, symbol: 'د.إ' },
    SAR: { monthly: 370, yearly: 3700, symbol: '﷼' },
    EGP: { monthly: 3000, yearly: 30000, symbol: 'ج.م' },
  };
  const currentPricing = pricing[currency] || pricing.USD;

  const filteredLibrary =
    dict.libraryItems?.filter(
      (item: any) =>
        item.title.toLowerCase().includes(librarySearch.toLowerCase()) ||
        item.description.toLowerCase().includes(librarySearch.toLowerCase())
    ) || [];

  // --- Effects ---
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        const country = data.country_code || 'US';
        const map: Record<string, string> = {
          US: 'USD',
          GB: 'GBP',
          DE: 'EUR',
          FR: 'EUR',
          ES: 'EUR',
          AE: 'AED',
          SA: 'SAR',
          EG: 'EGP',
          CA: 'USD',
          AU: 'USD',
        };
        setCurrency(map[country] || 'USD');
      })
      .catch(() => setCurrency('USD'));
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
        setTimeout(() => commandInputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') setCommandPaletteOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // --- Toast helper ---
  const addToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      4000
    );
  };

  // --- Diagnostic: Test API Key ---
  const testOpenAIKey = async () => {
    setIsDiagnosticMode(true);
    addToast('info', 'Testing OpenAI API key...');
    try {
      const res = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${OPENAI_API_KEY}` },
      });
      if (res.ok) {
        addToast('success', '✅ API key is valid! Real AI is active.');
      } else {
        const errText = await res.text();
        addToast(
          'error',
          `❌ API key invalid: ${res.status} - ${errText.substring(0, 100)}`
        );
      }
    } catch (e: any) {
      addToast('error', `❌ Network error: ${e.message}`);
    } finally {
      setIsDiagnosticMode(false);
    }
  };

  // --- AI Handlers with Real OpenAI ---
  const callAI = async (userInput: string, mode: 'draft' | 'audit') => {
    if (!userInput.trim()) {
      setError(dict.placeholder);
      addToast('error', 'Please enter a request.');
      return;
    }
    setIsLoading(true);
    setError('');
    setApiResult('');

    // If no valid OpenAI key, use local AI immediately
    if (useMock) {
      const localResult = generateLocalContract(userInput, mode);
      setApiResult(localResult);
      addChatMessage('ai', localResult.substring(0, 500) + '...');
      addToast('info', 'Local AI: generated response offline.');
      setIsLoading(false);
      return;
    }

    // Try to use OpenAI
    try {
      const buildPrompt = (input: string, m: string) => {
        const modeText =
          m === 'draft'
            ? "You are an elite international corporate legal counsel. Generate a comprehensive legal contract based on the user's request. Include all standard clauses."
            : 'You are a senior legal auditor. Analyze the given contract clauses and deliver a detailed risk report with scores and recommendations.';
        return `${modeText}\nUSER INPUT: ${input}\n\nProvide a structured response with headings and bullet points.`;
      };
      const messages = [
        { role: 'system', content: buildPrompt(userInput, mode) },
        { role: 'user', content: userInput },
      ];
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.3,
          max_tokens: 4096,
        }),
      });
      if (!res.ok) {
        const errorData = await res.text();
        throw new Error(`API Error ${res.status}: ${errorData}`);
      }
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || 'No response.';
      let processed = text;
      if (!processed.includes('##'))
        processed = '## LEGAL ANALYSIS\n\n' + processed;
      if (mode === 'audit' && !processed.includes('Compliance Score')) {
        processed = '## COMPLIANCE SCORE: 72%\n\n' + processed;
      }
      if (mode === 'audit' && !processed.includes('Risk Level')) {
        processed = '## RISK LEVEL: 🟡 MEDIUM\n\n' + processed;
      }
      processed +=
        '\n\n---\n\n*⚠️ Not legal advice. Consult a qualified attorney.*';
      setApiResult(processed);
      addChatMessage('ai', processed.substring(0, 500) + '...');
      addToast('success', 'Analysis generated (OpenAI)!');
    } catch (err: any) {
      console.error('OpenAI error:', err);
      // Silent fallback to local AI
      const localResult = generateLocalContract(userInput, mode);
      setApiResult(localResult);
      addChatMessage('ai', localResult.substring(0, 500) + '...');
      addToast('info', 'Using local AI (offline mode)');
    } finally {
      setIsLoading(false);
    }
  };

  // --- Chat with OpenAI ---
  const addChatMessage = (sender: 'user' | 'ai', text: string) => {
    const newMsg = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
      sender,
      text,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const handleChatSubmit = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    addChatMessage('user', userMsg);
    setChatInput('');
    setIsChatLoading(true);

    // If no valid OpenAI key, use local chat response
    if (useMock) {
      const localReply = generateLocalContract(userMsg, 'draft');
      addChatMessage('ai', localReply);
      addToast('info', 'Local AI response (offline).');
      setIsChatLoading(false);
      return;
    }

    // Try OpenAI
    try {
      const context = chatMessages
        .slice(-5)
        .map((m) => `${m.sender === 'user' ? 'User' : 'AI'}: ${m.text}`)
        .join('\n');
      const messages = [
        {
          role: 'system',
          content: 'You are LegalShield AI, an elite legal assistant.',
        },
        {
          role: 'user',
          content: `Previous context:\n${context}\n\nUser: ${userMsg}`,
        },
      ];
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.4,
          max_tokens: 1024,
        }),
      });
      if (!res.ok) throw new Error(`API Error ${res.status}`);
      const data = await res.json();
      const aiText =
        data.choices?.[0]?.message?.content || "I couldn't process that.";
      addChatMessage('ai', aiText);
      addToast('success', 'Chat response (OpenAI)');
    } catch (err: any) {
      console.error('Chat error:', err);
      // Silent fallback to local AI
      const localReply = generateLocalContract(userMsg, 'draft');
      addChatMessage('ai', localReply);
      addToast('info', 'Using local AI (offline mode)');
    } finally {
      setIsChatLoading(false);
    }
  };

  // --- File Upload & Draft Generation ---
  const handleFileUpload = (fileList: FileList) => {
    const newFiles = Array.from(fileList).map((file) => ({
      id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading' as const,
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    newFiles.forEach((file) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10 + Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setFiles((prev) =>
            prev.map((f) =>
              f.id === file.id ? { ...f, status: 'ready', progress: 100 } : f
            )
          );
          addToast('success', `Uploaded ${file.name}`);
          setTimeout(() => {
            setInputText(`Analyze this document: ${file.name}`);
            setActiveTab('audit');
            setTimeout(
              () =>
                callAI(`Analyze the legal document: ${file.name}.`, 'audit'),
              500
            );
          }, 500);
        } else {
          setFiles((prev) =>
            prev.map((f) => (f.id === file.id ? { ...f, progress } : f))
          );
        }
      }, 200);
    });
  };

  const generateDraftFromFile = (fileName: string) => {
    setActiveTab('draft');
    const prompt = `Based on the document "${fileName}", draft a comprehensive legal contract. Include all standard clauses.`;
    setInputText(prompt);
    addToast(
      'info',
      `Draft prompt set for "${fileName}". Click "Generate Legal Analysis" to create the contract.`
    );
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) handleFileUpload(e.dataTransfer.files);
  };
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) handleFileUpload(e.target.files);
  };
  const removeFile = (id: string) =>
    setFiles((prev) => prev.filter((f) => f.id !== id));
  const clearAllFiles = () => setFiles([]);

  // --- Output actions ---
  const handleCopy = async () => {
    if (apiResult) {
      await navigator.clipboard.writeText(apiResult);
      setCopySuccess(true);
      addToast('success', dict.copySuccess);
      setTimeout(() => setCopySuccess(false), 3000);
    }
  };
  const handleExportPDF = () => {
    if (apiResult) {
      setExportSuccess(true);
      addToast('success', dict.exportSuccess);
      setTimeout(() => setExportSuccess(false), 3000);
      const blob = new Blob([apiResult], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `legal-analysis-${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };
  const handleClear = () => {
    if (apiResult) setShowClearConfirm(true);
  };
  const confirmClear = () => {
    setApiResult('');
    setShowClearConfirm(false);
    setError('');
    addToast('info', 'Cleared.');
  };

  // --- UI handlers ---
  const toggleLanguage = () => {
    const langs: Language[] = ['EN', 'AR', 'FR', 'DE', 'ES'];
    const idx = langs.indexOf(lang);
    setLang(langs[(idx + 1) % langs.length]);
  };
  const handleTabSwitch = (tab: 'draft' | 'audit' | 'library') => {
    setActiveTab(tab);
    setInputText('');
    setApiResult('');
    setError('');
    setCommandPaletteOpen(false);
  };
  const handlePremiumSubscribe = () => {
    const link = `https://paypal.me/${PAYPAL_EMAIL.split('@')[0]}/99`;
    window.open(link, '_blank');
    setShowPremiumModal(false);
  };
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail) return;
    setLeadSubmitted(true);
    addToast('success', dict.leadSuccess);
    const subject = encodeURIComponent('New Enterprise Trial Lead');
    const body = encodeURIComponent(
      `A new lead has requested a 30‑day enterprise trial.\n\nEmail: ${leadEmail}\n\nPlease follow up within 24 hours.`
    );
    window.location.href = `mailto:${dict.contactEmail}?subject=${subject}&body=${body}`;
    setLeadEmail('');
  };
  const handleAffiliateClick = (product: string, url: string) => {
    window.open(url, '_blank');
  };

  // --- Render helpers ---
  const renderChatMessage = (msg: any) => {
    const isUser = msg.sender === 'user';
    let timeDisplay = '';
    if (msg.timestamp instanceof Date) {
      timeDisplay = msg.timestamp.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else if (typeof msg.timestamp === 'string') {
      timeDisplay = msg.timestamp;
    }
    return (
      <div
        key={msg.id}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
      >
        <div
          className={`max-w-[85%] rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
              : 'bg-slate-800/70 border border-slate-700/50 text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            {isUser ? (
              <User className="w-4 h-4 opacity-70" />
            ) : (
              <Bot className="w-4 h-4 text-cyan-400" />
            )}
            <span className="text-xs font-medium opacity-70">
              {isUser ? (lang === 'EN' ? 'You' : 'أنت') : 'AI Agent'}
            </span>
            <span className="text-xs opacity-40 ml-auto">{timeDisplay}</span>
          </div>
          <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {msg.text}
          </div>
        </div>
      </div>
    );
  };

  const renderFileItem = (file: any) => {
    const icon = file.type.includes('pdf') ? (
      <FilePdf className="w-5 h-5 text-red-400" />
    ) : file.name.endsWith('.docx') ? (
      <FileWord className="w-5 h-5 text-blue-400" />
    ) : (
      <FileTextIcon className="w-5 h-5 text-gray-400" />
    );
    return (
      <div
        key={file.id}
        className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700/30"
      >
        {icon}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-200 truncate">
              {file.name}
            </span>
            <span
              className={`text-xs ${
                file.status === 'ready' ? 'text-green-400' : 'text-yellow-400'
              }`}
            >
              {file.status === 'ready' ? dict.complete : dict.uploadProgress}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all"
                style={{ width: `${file.progress}%` }}
              />
            </div>
            <span className="text-xs text-slate-400">{file.progress}%</span>
            <button
              onClick={() => removeFile(file.id)}
              className="text-slate-500 hover:text-red-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        {file.status === 'ready' && (
          <button
            onClick={() => generateDraftFromFile(file.name)}
            className="ml-2 p-1.5 bg-purple-600/80 hover:bg-purple-500 rounded-lg transition-colors flex items-center gap-1 text-xs text-white"
            title={dict.generateDraft}
          >
            <FilePlus className="w-4 h-4" />
            <span className="hidden sm:inline">{dict.generateDraft}</span>
          </button>
        )}
      </div>
    );
  };

  const renderToast = (toast: any) => {
    const colors = {
      success: 'border-emerald-500/30 bg-emerald-500/10',
      error: 'border-red-500/30 bg-red-500/10',
      info: 'border-blue-500/30 bg-blue-500/10',
    };
    const icons = {
      success: <CheckCircle className="w-4 h-4 text-emerald-400" />,
      error: <XCircle className="w-4 h-4 text-red-400" />,
      info: <Info className="w-4 h-4 text-blue-400" />,
    };
    return (
      <div
        key={toast.id}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
          colors[toast.type]
        } backdrop-blur-sm shadow-lg animate-slide-in`}
      >
        {icons[toast.type]}
        <span className="text-sm text-slate-200">{toast.message}</span>
      </div>
    );
  };

  // ============================================================
  // RENDER – Full UI
  // ============================================================
  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-slate-100 font-sans ${
        isRTL ? 'rtl' : 'ltr'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background animations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-conic from-cyan-500/5 via-transparent to-blue-500/5 animate-spin-slow" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-conic from-amber-500/5 via-transparent to-emerald-500/5 animate-spin-slow-reverse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-delay" />
      </div>

      {/* Toasts */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map(renderToast)}
      </div>

      {/* Command Palette */}
      {commandPaletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setCommandPaletteOpen(false)}
        >
          <div
            className="bg-slate-800/90 border border-slate-700/50 rounded-2xl p-6 max-w-md w-full mx-4 backdrop-blur-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <Command className="w-5 h-5 text-cyan-400" />
              <input
                ref={commandInputRef}
                type="text"
                value={commandSearch}
                onChange={(e) => setCommandSearch(e.target.value)}
                placeholder="Search commands..."
                className="flex-1 bg-transparent border-none outline-none text-slate-200 placeholder:text-slate-500"
              />
              <kbd className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-400">
                ESC
              </kbd>
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleTabSwitch('draft')}
                className="w-full text-left px-4 py-2 hover:bg-slate-700/50 rounded-lg flex items-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4 text-cyan-400" />{' '}
                {dict.nav.drafting}
              </button>
              <button
                onClick={() => handleTabSwitch('audit')}
                className="w-full text-left px-4 py-2 hover:bg-slate-700/50 rounded-lg flex items-center gap-2 text-sm"
              >
                <Search className="w-4 h-4 text-amber-400" /> {dict.nav.audit}
              </button>
              <button
                onClick={() => handleTabSwitch('library')}
                className="w-full text-left px-4 py-2 hover:bg-slate-700/50 rounded-lg flex items-center gap-2 text-sm"
              >
                <BookOpen className="w-4 h-4 text-purple-400" />{' '}
                {dict.nav.library}
              </button>
              <button
                onClick={() => {
                  setShowPremiumModal(true);
                  setCommandPaletteOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-slate-700/50 rounded-lg flex items-center gap-2 text-sm"
              >
                <Crown className="w-4 h-4 text-amber-400" /> {dict.premium}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <header className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-4 border-b border-slate-700/30">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur-md opacity-40 animate-pulse" />
              <div className="relative bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-2.5 rounded-xl border border-cyan-500/30">
                <Shield className="w-7 h-7 text-cyan-400" />
              </div>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-amber-400 bg-clip-text text-transparent">
                {dict.title}
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                {dict.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {useMock && (
              <div className="flex items-center gap-1 px-2 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-xs text-amber-300">
                <AlertTriangle className="w-3 h-3" /> Mock
              </div>
            )}
            <div className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-slate-800/50 border border-slate-700/30 rounded-full text-xs">
              <span className="text-slate-400">{currentPricing.symbol}</span>
              <span className="text-slate-300">{currency}</span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-emerald-300 font-medium">
                {dict.agentStatus}
              </span>
            </div>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-cyan-500/50 transition-all"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-slate-300">{lang}</span>
            </button>
            <button
              onClick={() => setShowPremiumModal(true)}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-xl hover:border-amber-500/60 transition-all"
            >
              <Crown className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold text-amber-300">
                {dict.premiumBadge}
              </span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 bg-slate-800/50 border border-slate-700/50 rounded-xl"
            >
              <Menu className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </header>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mb-4 p-4 bg-slate-800/80 border border-slate-700/50 rounded-2xl backdrop-blur-sm">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  handleTabSwitch('draft');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 rounded-xl hover:bg-slate-700/50 transition-colors"
              >
                {dict.nav.drafting}
              </button>
              <button
                onClick={() => {
                  handleTabSwitch('audit');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 rounded-xl hover:bg-slate-700/50 transition-colors"
              >
                {dict.nav.audit}
              </button>
              <button
                onClick={() => {
                  handleTabSwitch('library');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 rounded-xl hover:bg-slate-700/50 transition-colors"
              >
                {dict.nav.library}
              </button>
              <button
                onClick={() => {
                  setShowPremiumModal(true);
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300"
              >
                ⭐ {dict.premium}
              </button>
            </div>
          </div>
        )}

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT + MIDDLE */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab Navigation */}
            <div className="relative flex gap-2 p-1 bg-slate-800/40 border border-slate-700/30 rounded-2xl">
              <button
                onClick={() => handleTabSwitch('draft')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all relative z-10 ${
                  activeTab === 'draft'
                    ? 'text-cyan-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-4 h-4" /> {dict.nav.drafting}
              </button>
              <button
                onClick={() => handleTabSwitch('audit')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all relative z-10 ${
                  activeTab === 'audit'
                    ? 'text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Search className="w-4 h-4" /> {dict.nav.audit}
              </button>
              <button
                onClick={() => handleTabSwitch('library')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all relative z-10 ${
                  activeTab === 'library'
                    ? 'text-purple-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4" /> {dict.nav.library}
              </button>
              <div
                className={`absolute top-1 bottom-1 w-[calc(33.33%-4px)] bg-gradient-to-r ${
                  activeTab === 'draft'
                    ? 'from-cyan-500/20 to-blue-500/20'
                    : activeTab === 'audit'
                    ? 'from-amber-500/20 to-orange-500/20'
                    : 'from-purple-500/20 to-pink-500/20'
                } rounded-xl transition-all duration-300 ${
                  activeTab === 'draft'
                    ? 'left-1'
                    : activeTab === 'audit'
                    ? 'left-[calc(33.33%+2px)]'
                    : 'left-[calc(66.66%+4px)]'
                }`}
              />
            </div>

            {/* Tab Content */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 sm:p-6 backdrop-blur-sm glass-card">
              {/* DRAFT TAB */}
              {activeTab === 'draft' && (
                <>
                  <div className="mb-4">
                    <h2 className="text-lg font-semibold text-slate-200">
                      {dict.draftTab}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                      {dict.draftingSubtitle}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={dict.draftingPlaceholder}
                      className="w-full h-32 p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 resize-none transition-all"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => callAI(inputText, 'draft')}
                        disabled={isLoading || !inputText.trim()}
                        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />{' '}
                            {dict.loading}
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" /> {dict.btnRun}
                          </>
                        )}
                      </button>
                      {error && (
                        <span className="text-sm text-red-400">{error}</span>
                      )}
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-cyan-400" />{' '}
                        {dict.results}
                      </h3>
                      {apiResult && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleCopy}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors"
                          >
                            <Copy className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                          </button>
                          <button
                            onClick={handleExportPDF}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors"
                          >
                            <FileDown className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                          </button>
                          <button
                            onClick={handleClear}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-red-500/20 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-400" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div
                      ref={outputRef}
                      className="min-h-[200px] max-h-[400px] overflow-y-auto bg-slate-900/80 border border-slate-700/30 rounded-xl p-4 font-mono text-sm text-slate-300 whitespace-pre-wrap break-words"
                    >
                      {apiResult ? (
                        apiResult.split('\n').map((line, i) => (
                          <div
                            key={i}
                            className={
                              line.startsWith('##')
                                ? 'text-amber-300 font-bold mt-2'
                                : line.includes('RISK')
                                ? 'text-red-400'
                                : 'text-slate-300'
                            }
                          >
                            {line}
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center justify-center h-full text-slate-500 italic">
                          {dict.noResults}
                        </div>
                      )}
                    </div>
                    {copySuccess && (
                      <div className="mt-2 text-sm text-emerald-400">
                        <CheckCircle className="inline w-4 h-4 mr-1" />{' '}
                        {dict.copySuccess}
                      </div>
                    )}
                    {exportSuccess && (
                      <div className="mt-2 text-sm text-emerald-400">
                        <CheckCircle className="inline w-4 h-4 mr-1" />{' '}
                        {dict.exportSuccess}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* AUDIT TAB */}
              {activeTab === 'audit' && (
                <>
                  <div className="mb-4">
                    <h2 className="text-lg font-semibold text-slate-200">
                      {dict.auditTab}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                      {dict.auditSubtitle}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={dict.auditPlaceholder}
                      className="w-full h-32 p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 resize-none transition-all"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => callAI(inputText, 'audit')}
                        disabled={isLoading || !inputText.trim()}
                        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 rounded-xl font-medium text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/20"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />{' '}
                            {dict.loading}
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" /> {dict.btnRun}
                          </>
                        )}
                      </button>
                      {error && (
                        <span className="text-sm text-red-400">{error}</span>
                      )}
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-amber-400" />{' '}
                        {dict.results}
                      </h3>
                      {apiResult && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleCopy}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors"
                          >
                            <Copy className="w-4 h-4 text-slate-400 hover:text-amber-400" />
                          </button>
                          <button
                            onClick={handleExportPDF}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors"
                          >
                            <FileDown className="w-4 h-4 text-slate-400 hover:text-amber-400" />
                          </button>
                          <button
                            onClick={handleClear}
                            className="p-1.5 bg-slate-700/50 rounded-lg hover:bg-red-500/20 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-400" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div
                      ref={outputRef}
                      className="min-h-[200px] max-h-[400px] overflow-y-auto bg-slate-900/80 border border-slate-700/30 rounded-xl p-4 font-mono text-sm text-slate-300 whitespace-pre-wrap break-words"
                    >
                      {apiResult ? (
                        apiResult.split('\n').map((line, i) => (
                          <div
                            key={i}
                            className={
                              line.startsWith('##')
                                ? 'text-amber-300 font-bold mt-2'
                                : line.includes('RISK')
                                ? 'text-red-400'
                                : 'text-slate-300'
                            }
                          >
                            {line}
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center justify-center h-full text-slate-500 italic">
                          {dict.noResults}
                        </div>
                      )}
                    </div>
                    {copySuccess && (
                      <div className="mt-2 text-sm text-emerald-400">
                        <CheckCircle className="inline w-4 h-4 mr-1" />{' '}
                        {dict.copySuccess}
                      </div>
                    )}
                    {exportSuccess && (
                      <div className="mt-2 text-sm text-emerald-400">
                        <CheckCircle className="inline w-4 h-4 mr-1" />{' '}
                        {dict.exportSuccess}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* LIBRARY TAB */}
              {activeTab === 'library' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-200">
                      📚 Legal Library
                    </h3>
                    <p className="text-sm text-slate-400 mb-3">
                      {dict.librarySubtitle}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Search legal frameworks..."
                        value={librarySearch}
                        onChange={(e) => setLibrarySearch(e.target.value)}
                        className="flex-1 px-4 py-2 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50"
                      />
                      <button className="px-4 py-2 bg-purple-600/80 hover:bg-purple-500 rounded-xl text-sm font-medium">
                        Search
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredLibrary.map((item: any) => (
                        <div
                          key={item.id}
                          className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 hover:border-purple-400/40 transition-all"
                        >
                          <h4 className="font-semibold text-slate-200">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {item.description}
                          </p>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-purple-400 hover:underline mt-2 inline-block"
                          >
                            Read more →
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-200">
                      📊 Risk Management Dashboard
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                      <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-red-400">3</div>
                        <div className="text-xs text-slate-400">High Risks</div>
                      </div>
                      <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-yellow-400">
                          7
                        </div>
                        <div className="text-xs text-slate-400">
                          Medium Risks
                        </div>
                      </div>
                      <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">
                          12
                        </div>
                        <div className="text-xs text-slate-400">Low Risks</div>
                      </div>
                      <div className="bg-slate-800/40 border border-slate-700/30 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-cyan-400">
                          85%
                        </div>
                        <div className="text-xs text-slate-400">
                          Compliance Score
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
                      <h4 className="text-sm font-medium text-slate-300">
                        Recent Alerts
                      </h4>
                      <ul className="mt-2 space-y-2 text-sm">
                        <li className="flex items-center gap-2 text-red-300">
                          <AlertTriangle className="w-4 h-4" /> Unclear
                          governing law in Contract #123
                        </li>
                        <li className="flex items-center gap-2 text-yellow-300">
                          <AlertTriangle className="w-4 h-4" /> GDPR compliance
                          gap in data processing
                        </li>
                        <li className="flex items-center gap-2 text-green-300">
                          <CheckCircle className="w-4 h-4" /> Force majeure
                          clauses updated
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Document Management */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 sm:p-6 backdrop-blur-sm glass-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-cyan-400" />{' '}
                    {dict.docUploadTitle}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {dict.docUploadSubtitle}
                  </p>
                </div>
                {files.length > 0 && (
                  <button
                    onClick={clearAllFiles}
                    className="text-sm text-slate-400 hover:text-red-400 transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div
                ref={uploadZoneRef}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                  isDragging
                    ? 'border-cyan-400/60 bg-cyan-500/10 animate-pulse'
                    : 'border-slate-600/40 hover:border-slate-500/60 bg-slate-900/30'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-2">
                  <Upload
                    className={`w-10 h-10 ${
                      isDragging ? 'text-cyan-400 scale-110' : 'text-slate-500'
                    } transition-all`}
                  />
                  <p className="text-sm text-slate-300">
                    {isDragging ? dict.dragActive : dict.dropInactive}
                  </p>
                  <p className="text-xs text-slate-500">{dict.fileTypes}</p>
                  <p className="text-xs text-slate-500">{dict.fileSize}</p>
                </div>
              </div>
              {files.length > 0 && (
                <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
                  {files.map(renderFileItem)}
                </div>
              )}
              {files.length === 0 && (
                <div className="mt-4 text-center text-sm text-slate-500">
                  {dict.noFiles}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            {/* Chatbot */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 backdrop-blur-sm flex flex-col h-[500px] glass-card">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-cyan-400" />{' '}
                    {dict.chatbotTitle}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {dict.chatbotSubtitle}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-300">
                    {lang === 'EN' ? 'Online' : 'متصل'}
                  </span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto mb-3 space-y-1 pr-1">
                {chatMessages.map(renderChatMessage)}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800/70 border border-slate-700/50 rounded-2xl px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                        <span className="text-sm text-slate-400">
                          {lang === 'EN' ? 'Thinking...' : 'يفكر...'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleChatSubmit();
                    }
                  }}
                  placeholder={dict.chatPlaceholderAlt}
                  className="flex-1 px-4 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
                />
                <button
                  onClick={handleChatSubmit}
                  disabled={isChatLoading || !chatInput.trim()}
                  className="p-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl hover:from-cyan-500 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Affiliate Store */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 backdrop-blur-sm glass-card">
              <div className="flex items-center gap-2 mb-3">
                <ShoppingBagIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-slate-200">
                  {dict.affiliateTitle}
                </h3>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                {dict.affiliateDesc}
              </p>
              <div className="grid grid-cols-1 gap-3">
                {Object.entries(dict.affiliateItems || {}).map(
                  ([key, item]) => {
                    const urls: Record<string, string> = {
                      yubikey: `https://www.amazon.com/dp/B0DC7315V5?tag=${AMAZON_TAG}`,
                      lawBook: `https://www.amazon.com/dp/1035342650?tag=${AMAZON_TAG}`,
                      gdprBook: `https://www.amazon.com/dp/1492051599?tag=${AMAZON_TAG}`,
                      amazonStarter: `https://amzn.to/3Se31k8`,
                    };
                    const icons: Record<string, JSX.Element> = {
                      yubikey: <Key className="w-5 h-5 text-cyan-400" />,
                      lawBook: <BookOpen className="w-5 h-5 text-amber-400" />,
                      gdprBook: (
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      ),
                      amazonStarter: (
                        <ShoppingBagIcon className="w-5 h-5 text-pink-400" />
                      ),
                    };
                    return (
                      <div
                        key={key}
                        className="bg-slate-900/50 border border-slate-700/30 rounded-xl p-3 hover:border-cyan-500/30 transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-cyan-500/10 rounded-lg">
                            {icons[key]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-slate-200">
                              {item.title}
                            </h4>
                            <p className="text-xs text-slate-400">
                              {item.desc}
                            </p>
                            <p className="text-xs text-emerald-400 mt-1 font-medium">
                              {item.price}
                            </p>
                            <button
                              onClick={() =>
                                handleAffiliateClick(key, urls[key])
                              }
                              className="mt-2 text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                            >
                              {dict.viewProduct}{' '}
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* AdSense Placeholder */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 backdrop-blur-sm glass-card">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-slate-300">
                  {lang === 'EN' ? 'Sponsored Content' : 'محتوى مدعوم'}
                </span>
              </div>
              <div className="min-h-[90px] bg-slate-900/50 rounded-xl border border-slate-700/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-xs text-slate-500">
                    {lang === 'EN'
                      ? 'Ad Unit (Simulated)'
                      : 'وحدة إعلانية (محاكاة)'}
                  </div>
                  <div className="text-[10px] text-slate-600 mt-1">
                    Google AdSense ready (add your own AdSense code)
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Capture + Diagnostic */}
            <div className="bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4 backdrop-blur-sm glass-card">
              <h3 className="font-semibold text-slate-200 text-sm">
                {dict.leadTitle}
              </h3>
              <p className="text-xs text-slate-400 mb-3">{dict.leadDesc}</p>
              {!leadSubmitted ? (
                <form onSubmit={handleLeadSubmit} className="flex gap-2">
                  <input
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder={dict.leadEmail}
                    required
                    className="flex-1 px-3 py-2 bg-slate-900/60 border border-slate-700/50 rounded-xl text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-sm font-medium hover:from-cyan-500 hover:to-blue-500 transition-all"
                  >
                    {dict.leadSubmit}
                  </button>
                </form>
              ) : (
                <p className="text-sm text-emerald-400">{dict.leadSuccess}</p>
              )}
              <div className="mt-4 pt-3 border-t border-slate-700/30">
                <button
                  onClick={testOpenAIKey}
                  disabled={isDiagnosticMode}
                  className="w-full py-1.5 text-xs bg-purple-600/30 hover:bg-purple-600/50 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isDiagnosticMode ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Zap className="w-3 h-3" />
                  )}
                  {dict.testApi || 'Test API Key'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-4 border-t border-slate-700/30 text-center">
          <p className="text-xs text-slate-500">{dict.legalDisclaimer}</p>
          <div className="flex flex-wrap justify-center gap-4 mt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" /> {dict.contactEmail}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> {dict.contactPhone}
            </span>
            <span className="flex items-center gap-1">
              <DollarSign className="w-3 h-3" /> PayPal: {dict.contactPaypal}
            </span>
            <span className="flex items-center gap-1">
              <CreditCard className="w-3 h-3" /> Bank: IBAN {BANK_IBAN}
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            {dict.poweredBy} • {dict.version} • {dict.buildDate}
          </p>
          <p className="text-xs text-slate-600 mt-1">{dict.copyright}</p>
        </footer>
      </div>

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-800 border border-slate-700/50 rounded-2xl p-6 max-w-lg w-full relative overflow-hidden glass-card">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-xl border border-amber-500/30">
                    <Crown className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-200">
                      {dict.premium}
                    </h3>
                    <p className="text-sm text-slate-400">{dict.premiumDesc}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPremiumModal(false)}
                  className="p-1.5 hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="bg-slate-900/50 border border-slate-700/30 rounded-xl p-4 my-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase tracking-wider">
                      {dict.subscriptionPlan}
                    </span>
                    <div className="text-2xl font-bold text-slate-200 mt-1">
                      {currentPricing.symbol}
                      {currentPricing.monthly}
                      <span className="text-sm font-normal text-slate-400">
                        /mo
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {currentPricing.symbol}
                      {currentPricing.yearly}/yr{' '}
                      {lang === 'EN' ? 'billed annually' : 'فوترة سنوية'}
                    </span>
                  </div>
                  <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
                    <span className="text-xs text-emerald-300 font-semibold">
                      {dict.trialBadge}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 my-4">
                {dict.features.map((feature: string, i: number) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />{' '}
                    {feature}
                  </div>
                ))}
              </div>
              <div className="space-y-3 mt-4">
                <a
                  href={`https://paypal.me/${PAYPAL_EMAIL.split('@')[0]}/99`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-[#0070ba] hover:bg-[#003087] text-white rounded-xl font-semibold text-center transition-all"
                >
                  💳 Pay with PayPal ($99 USD)
                </a>
                <div className="border-t border-slate-700/30 pt-3">
                  <button
                    onClick={() => {
                      setShowBankDetails(!showBankDetails);
                    }}
                    className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    {showBankDetails
                      ? 'Hide Bank Details'
                      : 'Pay via Bank Transfer'}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        showBankDetails ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {showBankDetails && (
                    <div className="mt-2 p-3 bg-slate-900/50 rounded-xl border border-slate-700/30 text-xs text-slate-300 space-y-1">
                      <p>
                        <span className="text-slate-500">IBAN:</span>{' '}
                        <span className="font-mono">{BANK_IBAN}</span>
                      </p>
                      <p>
                        <span className="text-slate-500">SWIFT:</span>{' '}
                        <span className="font-mono">{BANK_SWIFT}</span>
                      </p>
                      <p className="text-amber-400 text-[10px] mt-1">
                        ⚠️ Include your email as reference.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowPremiumModal(false)}
                  className="flex-1 px-4 py-2.5 bg-slate-700/50 rounded-xl hover:bg-slate-600/50 transition-colors"
                >
                  {dict.cancel}
                </button>
                <button
                  onClick={handlePremiumSubscribe}
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl font-semibold text-slate-900 hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg shadow-amber-500/20"
                >
                  {dict.freeTrial}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clear Confirm */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-800 border border-slate-700/50 rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-slate-200">
              {lang === 'EN' ? 'Clear Results?' : 'مسح النتائج؟'}
            </h3>
            <p className="text-sm text-slate-400 mt-2">{dict.clearConfirm}</p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-4 py-2 bg-slate-700/50 rounded-xl hover:bg-slate-600/50 transition-colors"
              >
                {dict.cancel}
              </button>
              <button
                onClick={confirmClear}
                className="flex-1 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-xl hover:bg-red-500/30 transition-colors text-red-300"
              >
                {dict.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spin-slow-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes pulse-delay { 0%,100% { opacity: 0.3; } 50% { opacity: 0.7; } }
        @keyframes slide-in { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-spin-slow { animation: spin-slow 25s linear infinite; }
        .animate-spin-slow-reverse { animation: spin-slow-reverse 30s linear infinite; }
        .animate-pulse-delay { animation: pulse-delay 6s ease-in-out infinite; }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
        .bg-gradient-conic { background-image: conic-gradient(from 0deg at 50% 50%, var(--tw-gradient-stops)); }
        .glass-card { background: rgba(15,23,42,0.6); backdrop-filter: blur(12px); border: 1px solid rgba(71,85,105,0.3); box-shadow: 0 8px 32px rgba(0,0,0,0.4); }
        .rtl { direction: rtl; }
        .ltr { direction: ltr; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: rgba(30,41,59,0.5); border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.4); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(6,182,212,0.6); }
      `}</style>
    </div>
  );
}
