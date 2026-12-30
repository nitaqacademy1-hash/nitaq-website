import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, ChevronDown, MessageSquare, Phone, Send, ShieldCheck, User, X } from 'lucide-react';
import { useLanguage } from '../i18n/context';
import { stripLangPrefix } from '../i18n/config';
import { trackEvent, ANALYTICS_EVENTS } from '../utils/analytics';
import '../styles/lead-popup.css';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxoF4VKvsRxBoTfwCq7KyK7llaJ7Q-dwoS9MVyRl8Cri0uWiWh0vuBNZL-BbWNwhluJ/exec';

const COUNTRY_CODES = [
  { code: '+971', label: '🇦🇪 +971 (UAE)' },
  { code: '+966', label: '🇸🇦 +966 (KSA)' },
  { code: '+974', label: '🇶🇦 +974 (QAT)' },
  { code: '+968', label: '🇴🇲 +968 (OMN)' },
  { code: '+965', label: '🇰🇼 +965 (KWT)' },
  { code: '+973', label: '🇧🇭 +973 (BHR)' },
  { code: '+91',  label: '🇮🇳 +91 (IND)' },
  { code: '+92',  label: '🇵🇰 +92 (PAK)' },
  { code: '+20',  label: '🇪🇬 +20 (EGY)' },
  { code: '+44',  label: '🇬🇧 +44 (UK)' },
  { code: '+1',   label: '🇺🇸 +1 (USA)' },
];

const COURSE_DIRECTORY = {
  '/': {
    en: 'Nitaq Academy Admissions',
    ar: 'القبول والتسجيل في أكاديمية نطاق',
    badgeEn: 'Admissions & Enrolment',
    badgeAr: 'القبول والتسجيل'
  },
  '/sat-preparation-sharjah': {
    en: 'Digital SAT Preparation (Sharjah)',
    ar: 'التحضير لاختبار SAT الرقمي (الشارقة)',
    badgeEn: 'SAT Coaching',
    badgeAr: 'تدريب SAT'
  },
  '/sat-preparation-dubai': {
    en: 'Digital SAT Preparation (Dubai)',
    ar: 'التحضير لاختبار SAT الرقمي (دبي)',
    badgeEn: 'SAT Coaching',
    badgeAr: 'تدريب SAT'
  },
  '/sat-preparation': {
    en: 'Digital SAT Preparation',
    ar: 'التحضير لاختبار SAT الرقمي',
    badgeEn: 'SAT Coaching',
    badgeAr: 'تدريب SAT'
  },
  '/sat/diagnostic': {
    en: 'Free Digital SAT Diagnostic Test',
    ar: 'تقييم SAT الرقمي المجاني',
    badgeEn: 'Free Diagnostic',
    badgeAr: 'تقييم مجاني'
  },
  '/ielts-course': {
    en: 'IELTS Academic & General Training',
    ar: 'دورة اختبار IELTS الأكاديمي والعام',
    badgeEn: 'English Exam Prep',
    badgeAr: 'اختبارات اللغة'
  },
  '/ielts-coaching-dubai': {
    en: 'IELTS Coaching Dubai',
    ar: 'تدريب اختبار IELTS دبي',
    badgeEn: 'English Exam Prep',
    badgeAr: 'اختبارات اللغة'
  },
  '/toefl-course': {
    en: 'TOEFL iBT Preparation',
    ar: 'التحضير لاختبار TOEFL iBT',
    badgeEn: 'English Exam Prep',
    badgeAr: 'اختبارات اللغة'
  },
  '/pte-course': {
    en: 'PTE Academic Preparation',
    ar: 'التحضير لاختبار PTE الأكاديمي',
    badgeEn: 'English Exam Prep',
    badgeAr: 'اختبارات اللغة'
  },
  '/gmat-preparation': {
    en: 'GMAT Preparation',
    ar: 'التحضير لاختبار GMAT',
    badgeEn: 'Graduate Exam Prep',
    badgeAr: 'اختبارات الدراسات العليا'
  },
  '/gre-preparation': {
    en: 'GRE Preparation',
    ar: 'التحضير لاختبار GRE',
    badgeEn: 'Graduate Exam Prep',
    badgeAr: 'اختبارات الدراسات العليا'
  },
  '/academic-excellence': {
    en: 'School Tuition (IGCSE, A-Level, IB & CBSE)',
    ar: 'الدروس المدرسية الخصوصية (IGCSE و IB و CBSE)',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/maths-tuition-sharjah': {
    en: 'Mathematics Tuition',
    ar: 'دروس تقوية الرياضيات',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/science-tuition-sharjah': {
    en: 'Science Tuition',
    ar: 'دروس تقوية العلوم',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/physics-tuition-sharjah': {
    en: 'Physics Tuition',
    ar: 'دروس تقوية الفيزياء',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/chemistry-tuition-sharjah': {
    en: 'Chemistry Tuition',
    ar: 'دروس تقوية الكيمياء',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/biology-tuition-sharjah': {
    en: 'Biology Tuition',
    ar: 'دروس تقوية الأحياء',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/business-studies-tuition-sharjah': {
    en: 'Business Studies Tuition',
    ar: 'دروس دراسات الأعمال',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/accountancy-tuition-sharjah': {
    en: 'Accountancy Tuition',
    ar: 'دروس تقوية المحاسبة',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/economics-tuition-sharjah': {
    en: 'Economics Tuition',
    ar: 'دروس تقوية الاقتصاد',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/english-tuition-sharjah': {
    en: 'English Language Tuition',
    ar: 'دروس تقوية اللغة الإنجليزية',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/social-science-tuition-sharjah': {
    en: 'Social Science Tuition',
    ar: 'دروس العلوم الاجتماعية',
    badgeEn: 'School Tuition',
    badgeAr: 'الدروس المدرسية'
  },
  '/foundation-jee-neet': {
    en: 'JEE & NEET Foundation Course',
    ar: 'برنامج التأسيس لاختبارات JEE و NEET',
    badgeEn: 'Competitive Exam Prep',
    badgeAr: 'امتحانات القبول'
  },
  '/ai-robotics-kids': {
    en: 'AI & Robotics for Kids',
    ar: 'الذكاء الاصطناعي والروبوتات للأطفال',
    badgeEn: 'Kids Tech Lab',
    badgeAr: 'برامج الأطفال'
  },
  '/cybersecurity-course-sharjah': {
    en: 'Cybersecurity Certification Course',
    ar: 'دورة شهادة الأمن السيبراني',
    badgeEn: 'Professional Tech',
    badgeAr: 'دورات التقنية'
  },
  '/spoken-english': {
    en: 'Spoken English & Fluency',
    ar: 'دورة المحادثة والطلاقة بالإنجليزية',
    badgeEn: 'Language Training',
    badgeAr: 'دورات اللغات'
  },
  '/spoken-arabic': {
    en: 'Spoken Arabic Course',
    ar: 'دورة المحادثة باللغة العربية',
    badgeEn: 'Language Training',
    badgeAr: 'دورات اللغات'
  },
  '/french': {
    en: 'French Language Course (A1-B2)',
    ar: 'دورة اللغة الفرنسية (A1-B2)',
    badgeEn: 'Language Training',
    badgeAr: 'دورات اللغات'
  },
  '/german': {
    en: 'German Language Course (A1-B2)',
    ar: 'دورة اللغة الألمانية (A1-B2)',
    badgeEn: 'Language Training',
    badgeAr: 'دورات اللغات'
  },
  '/spanish': {
    en: 'Spanish Language Course',
    ar: 'دورة اللغة الإسبانية',
    badgeEn: 'Language Training',
    badgeAr: 'دورات اللغات'
  },
  '/acca-course': {
    en: 'ACCA Qualification Course',
    ar: 'دورة شهادة ACCA للمحاسبين',
    badgeEn: 'Finance & Accounting',
    badgeAr: 'المالية والمحاسبة'
  },
  '/cma-course': {
    en: 'CMA (Certified Management Accountant)',
    ar: 'شهادة المحاسب الإداري المعتمد CMA',
    badgeEn: 'Finance & Accounting',
    badgeAr: 'المالية والمحاسبة'
  },
  '/cpa-course': {
    en: 'CPA (Certified Public Accountant)',
    ar: 'شهادة المحاسب القانوني المعتمد CPA',
    badgeEn: 'Finance & Accounting',
    badgeAr: 'المالية والمحاسبة'
  },
  '/uae-vat': {
    en: 'UAE VAT Practical Training Course',
    ar: 'دورة ضريبة القيمة المضافة في الإمارات',
    badgeEn: 'Taxation & Accounting',
    badgeAr: 'الضرائب والمحاسبة'
  },
  '/uae-corporate-tax': {
    en: 'UAE Corporate Tax Practical Course',
    ar: 'دورة ضريبة الشركات في الإمارات',
    badgeEn: 'Taxation & Accounting',
    badgeAr: 'الضرائب والمحاسبة'
  },
  '/finance-courses': {
    en: 'Accounting & Finance Courses',
    ar: 'دورات المحاسبة والمالية المتخصصة',
    badgeEn: 'Finance & Accounting',
    badgeAr: 'المالية والمحاسبة'
  },
  '/ai-course': {
    en: 'AI & Machine Learning Course',
    ar: 'دورة الذكاء الاصطناعي وتعلم الآلة',
    badgeEn: 'Tech & AI',
    badgeAr: 'التقنية والذكاء الاصطناعي'
  },
  '/power-bi-excel': {
    en: 'Power BI & Advanced Excel Course',
    ar: 'دورة Power BI و Excel المتقدم',
    badgeEn: 'Tech & Analytics',
    badgeAr: 'البيانات والتقنية'
  },
  '/chrm': {
    en: 'Certified Human Resource Manager (CHRM)',
    ar: 'شهادة مدير الموارد البشرية المعتمد (CHRM)',
    badgeEn: 'Business & HR',
    badgeAr: 'الأعمال والموارد البشرية'
  },
  '/hrm-courses': {
    en: 'Human Resource Management (HRM)',
    ar: 'دورات إدارة الموارد البشرية',
    badgeEn: 'Business & HR',
    badgeAr: 'الأعمال والموارد البشرية'
  },
  '/sales-negotiations': {
    en: 'Sales & Negotiation Mastery',
    ar: 'دورة المبيعات وفنون التفاوض',
    badgeEn: 'Business & Sales',
    badgeAr: 'الأعمال والمبيعات'
  },
  '/professional-marketing-course': {
    en: 'Professional Marketing Course',
    ar: 'دورة التسويق الاحترافي',
    badgeEn: 'Business & Marketing',
    badgeAr: 'التسويق والأعمال'
  },
  '/courses/professional-digital-marketing-course-sharjah-uae': {
    en: 'Professional Digital Marketing Course',
    ar: 'دورة التسويق الرقمي الاحترافي',
    badgeEn: 'Digital Marketing',
    badgeAr: 'التسويق الرقمي'
  },
  '/software-engineering-diploma-sharjah': {
    en: 'Software Engineering Diploma',
    ar: 'دبلوم هندسة البرمجيات',
    badgeEn: 'Software Engineering',
    badgeAr: 'هندسة البرمجيات'
  },
  '/cpcd-courses': {
    en: 'Certified Professional Career Development (CPCD)',
    ar: 'برنامج التطوير المهني المعتمد (CPCD)',
    badgeEn: 'Professional Growth',
    badgeAr: 'التطوير المهني'
  },
  '/data-management': {
    en: 'Data Management & Analytics',
    ar: 'دورة إدارة البيانات وتحليلها',
    badgeEn: 'Tech & Data',
    badgeAr: 'إدارة البيانات'
  },
  '/soft-skills-training': {
    en: 'Corporate Soft Skills & Leadership',
    ar: 'تدريب المهارات القيادية والشخصية',
    badgeEn: 'Corporate Training',
    badgeAr: 'التدريب المؤسسي'
  },
  '/test-preparations': {
    en: 'Test Preparation Programs',
    ar: 'برامج التحضير للاختبارات الدولية',
    badgeEn: 'Test Prep',
    badgeAr: 'اختبارات القبول'
  },
  '/language-trainings': {
    en: 'Language Training Programs',
    ar: 'برامج تدريب اللغات',
    badgeEn: 'Language Trainings',
    badgeAr: 'تدريب اللغات'
  },
  '/professional-certifications': {
    en: 'Professional Certifications',
    ar: 'الشهادات المهنية المعتمدة',
    badgeEn: 'Certifications',
    badgeAr: 'الشهادات المهنية'
  },
  '/corporate-trainings': {
    en: 'Corporate Training Solutions',
    ar: 'حلول التدريب المؤسسي للشركات',
    badgeEn: 'Corporate Training',
    badgeAr: 'التدريب المؤسسي'
  },
  '/courses': {
    en: 'Nitaq Academy Programs & Courses',
    ar: 'جميع دورات وبرامج أكاديمية نطاق',
    badgeEn: 'All Courses',
    badgeAr: 'جميع الدورات'
  }
};

/** Determine if a path represents the main page or any course page */
function resolveCourseInfo(rawPath, lang) {
  const path = stripLangPrefix(rawPath);
  const normalized = path === '' ? '/' : (path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path);

  // Check direct directory match
  if (COURSE_DIRECTORY[normalized]) {
    return {
      isEligible: true,
      isHome: normalized === '/',
      courseTitle: lang === 'ar' ? COURSE_DIRECTORY[normalized].ar : COURSE_DIRECTORY[normalized].en,
      badge: lang === 'ar' ? COURSE_DIRECTORY[normalized].badgeAr : COURSE_DIRECTORY[normalized].badgeEn,
      path: normalized
    };
  }

  // Check if it's a dynamic or sub-course route (e.g., /courses/...)
  if (normalized.startsWith('/courses/') || normalized.includes('-course') || normalized.includes('-tuition-') || normalized.includes('-training') || normalized.includes('-preparation')) {
    const slugName = normalized.split('/').pop().replace(/-/g, ' ');
    const formatted = slugName.replace(/\b\w/g, c => c.toUpperCase());
    return {
      isEligible: true,
      isHome: false,
      courseTitle: formatted,
      badge: lang === 'ar' ? 'استفسار عن الدورة' : 'Course Enquiry',
      path: normalized
    };
  }

  return { isEligible: false, isHome: false, courseTitle: '', badge: '', path: normalized };
}

export default function LeadPopupModal() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+971');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Track the last path where the popup was dismissed by the user to avoid popping again on the exact same page view
  const dismissedPathRef = useRef(null);
  const currentPathRef = useRef(null);

  const courseInfo = resolveCourseInfo(pathname, lang);

  // Handle route change: Pop up for main page and for every course page
  useEffect(() => {
    // Exclude admin, assessment quiz, or non-eligible routes
    const path = stripLangPrefix(pathname);
    if (
      path.startsWith('/admin') ||
      path.startsWith('/sat/diagnostic/quiz') ||
      path.startsWith('/sat/diagnostic/results') ||
      path.startsWith('/sat/diagnostic/math-report') ||
      path.startsWith('/verify') ||
      path.startsWith('/certificate') ||
      path.startsWith('/terms-and-conditions') ||
      path.startsWith('/privacy-policy')
    ) {
      setIsOpen(false);
      return;
    }

    if (!courseInfo.isEligible) {
      setIsOpen(false);
      return;
    }

    // If user navigated to a new course page or entered main page
    if (courseInfo.path !== currentPathRef.current) {
      currentPathRef.current = courseInfo.path;
      // Reset submitted state for new page
      setIsSuccess(false);
      setErrorMessage('');

      // If user hasn't dismissed popup on this specific page yet, schedule the popup!
      if (dismissedPathRef.current !== courseInfo.path) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 30000); // Allow visitors 30 seconds to explore before showing the enquiry popup

        return () => clearTimeout(timer);
      }
    }
  }, [pathname, courseInfo.isEligible, courseInfo.path]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    dismissedPathRef.current = courseInfo.path;
  }, [courseInfo.path]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage(isAr ? 'يرجى كتابة الاسم بالكامل' : 'Please enter your full name');
      return;
    }
    if (!phone.trim() || phone.trim().length < 6) {
      setErrorMessage(isAr ? 'يرجى كتابة رقم هاتف صحيح' : 'Please enter a valid phone number');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const fullPhone = `${countryCode} ${phone.trim()}`;
    const courseName = courseInfo.courseTitle || 'Nitaq Admissions';

    try {
      const pageUrl = typeof window !== 'undefined' ? window.location.href : courseInfo.path;
      const params = new URLSearchParams();
      params.append('name', name.trim());
      params.append('phone', fullPhone);
      params.append('email', '');
      params.append('branch', 'Sharjah');
      params.append('subject', isAr ? `استفسار عن ${courseName}` : `Course Enquiry - ${courseName}`);
      params.append('course', courseName);
      params.append('message', `Lead captured from website popup on ${pageUrl}`);
      params.append('page_url', pageUrl);
      params.append('form_type', 'course_popup');
      params.append('timestamp', new Date().toISOString());

      try {
        await fetch(SCRIPT_URL, { method: 'POST', body: params });
      } catch {
        // Fallback blind POST to bypass CORS without losing lead
        await fetch(SCRIPT_URL, { method: 'POST', body: params, mode: 'no-cors' });
      }

      trackEvent(ANALYTICS_EVENTS.FORM, 'course_popup_submit');
      setSubmittedData({ name: name.trim(), phone: fullPhone, course: courseName });
      setIsSuccess(true);
    } catch {
      // Even if network fails, treat as recorded locally and provide WhatsApp fallback
      setSubmittedData({ name: name.trim(), phone: fullPhone, course: courseName });
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!courseInfo.isEligible || !isOpen) {
    return null;
  }

  const courseTitle = courseInfo.courseTitle;
  const isHome = courseInfo.isHome;

  const waMessage = encodeURIComponent(
    isAr
      ? `مرحباً أكاديمية نطاق، أود الاستفسار عن ${courseTitle}.\nالاسم: ${submittedData?.name || name}\nالهاتف: ${submittedData?.phone || `${countryCode} ${phone}`}`
      : `Hi Nitaq Academy, I would like to enquire about ${courseTitle}.\nName: ${submittedData?.name || name}\nPhone: ${submittedData?.phone || `${countryCode} ${phone}`}`
  );
  const waUrl = `https://wa.me/971527569908?text=${waMessage}`;

  return (
    <div
      className={`nlp-overlay ${isOpen ? 'is-active' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nlp-title"
      onClick={handleClose}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="nlp-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          type="button"
          className="nlp-close-btn"
          aria-label={isAr ? 'إغلاق النافذة' : 'Close popup'}
          onClick={handleClose}
        >
          <X size={18} />
        </button>

        {!isSuccess ? (
          <>
            {/* Header */}
            <div className="nlp-header">
              <div className="nlp-badge">
                <span className="nlp-badge-dot" />
                {courseInfo.badge}
              </div>
              <h2 id="nlp-title" className="nlp-title">
                {isHome
                  ? (isAr ? 'تحدث مع كبار مستشارينا الأكاديميين' : 'Talk to Our Senior Academic Advisors')
                  : (isAr ? `استفسر عن ${courseTitle}` : `Enquire About ${courseTitle}`)}
              </h2>
              <p className="nlp-subtitle">
                {isHome
                  ? (isAr
                    ? 'أدخل بياناتك للحصول على استشارة مجانية، تفاصيل الرسوم، وجداول الدفعات القادمة.'
                    : 'Enter your details to receive free course consultation, fees structure & upcoming batch schedules.')
                  : (isAr
                    ? 'احصل على الخطة التدريبية، الرسوم الخاصة، والمقاعد المتاحة فوراً.'
                    : 'Get the full syllabus, upcoming batch timings, fees details & speak with our course specialist.')}
              </p>
            </div>

            {/* Error notice */}
            {errorMessage && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#fca5a5',
                fontSize: '12px',
                padding: '8px 12px',
                borderRadius: '8px',
                marginBottom: '12px'
              }}>
                {errorMessage}
              </div>
            )}

            {/* Simple Form (Name & Phone Number) */}
            <form className="nlp-form" onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="nlp-field">
                <label htmlFor="nlp-name-input" className="nlp-label">
                  <span>{isAr ? 'الاسم الكامل' : 'Full Name'}</span>
                  <span className="nlp-required">*</span>
                </label>
                <div className="nlp-input-wrapper">
                  <span className="nlp-input-icon">
                    <User size={16} />
                  </span>
                  <input
                    id="nlp-name-input"
                    type="text"
                    className="nlp-input"
                    placeholder={isAr ? 'مثال: أحمد علي' : 'e.g. John Doe'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="nlp-field">
                <label htmlFor="nlp-phone-input" className="nlp-label">
                  <span>{isAr ? 'رقم الهاتف / الواتساب' : 'Phone Number (WhatsApp)'}</span>
                  <span className="nlp-required">*</span>
                </label>
                <div className="nlp-phone-group">
                  <div className="nlp-country-select-wrapper">
                    <select
                      className="nlp-country-select"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      aria-label={isAr ? 'مفتاح الدولة' : 'Country code'}
                    >
                      {COUNTRY_CODES.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="nlp-select-arrow" />
                  </div>
                  <div className="nlp-input-wrapper nlp-phone-wrapper">
                    <span className="nlp-input-icon">
                      <Phone size={16} />
                    </span>
                    <input
                      id="nlp-phone-input"
                      type="tel"
                      className="nlp-input"
                      placeholder={countryCode === '+971' ? '50 123 4567' : (isAr ? 'رقم الهاتف' : 'Phone number')}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button type="submit" className="nlp-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="nlp-spinner" />
                    <span>{isAr ? 'جاري الإرسال...' : 'Submitting...'}</span>
                  </>
                ) : (
                  <>
                    <span>{isAr ? 'احصل على التفاصيل والرسوم' : 'Get Course Details & Fees'}</span>
                    <Send size={15} style={{ transform: isAr ? 'scaleX(-1)' : 'none' }} />
                  </>
                )}
              </button>

              {/* Trust Badge */}
              <div className="nlp-trust">
                <ShieldCheck size={14} color="#8ec46a" />
                <span>{isAr ? 'بياناتك في أمان تام وسرية مطلقة • لا رسائل مزعجة' : '100% Confidential • Fast response within minutes'}</span>
              </div>

              {/* Direct WhatsApp Option */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nlp-whatsapp-alt"
                onClick={() => trackEvent(ANALYTICS_EVENTS.WHATSAPP, 'popup_whatsapp_direct')}
              >
                <MessageSquare size={14} />
                <span>{isAr ? 'أو تواصل فوراً عبر الواتساب' : 'Or chat instantly on WhatsApp'}</span>
              </a>
            </form>
          </>
        ) : (
          /* Success Screen */
          <div className="nlp-success">
            <div className="nlp-success-icon">
              <CheckCircle2 size={34} />
            </div>
            <h3 className="nlp-success-title">
              {isAr ? `شكراً لك، ${submittedData?.name}!` : `Thank you, ${submittedData?.name}!`}
            </h3>
            <p className="nlp-success-desc">
              {isAr
                ? `تم استلام طلبك بنجاح بخصوص ${submittedData?.course}. سيتواصل معك مستشارنا الأكاديمي قريباً عبر الهاتف أو الواتساب على ${submittedData?.phone}.`
                : `We have received your enquiry for ${submittedData?.course}. Our academic consultant will reach out to you shortly via phone or WhatsApp at ${submittedData?.phone}.`}
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nlp-whatsapp-cta-btn"
              onClick={() => trackEvent(ANALYTICS_EVENTS.WHATSAPP, 'popup_success_whatsapp')}
            >
              <MessageSquare size={18} />
              <span>{isAr ? 'تحدث مع مستشار القبول الآن عبر واتساب' : 'Chat with Admissions on WhatsApp Now'}</span>
            </a>

            <div>
              <button type="button" className="nlp-done-btn" onClick={handleClose}>
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
