import React, { useState } from 'react';
import { Link } from '../i18n/Link';
import { useLanguage } from '../i18n/context';
import SEO from '../components/SEO';
import { Calendar, User, ArrowRight, ExternalLink, Filter, Search } from 'lucide-react';

const articles = [
{
    "id": 48,
    "title": "Private or Group English Classes in Sharjah: Which Should You Choose?",
    "excerpt": "Compare private and group spoken English classes in Sharjah. Learn which format fits your level, work schedule and speaking goals, and enquire about Nitaq Academy.",
    "category": "Career & Courses",
    "path": "/article/private-vs-group-english-classes-sharjah",
    "coursePath": "/spoken-english",
    "courseLabel": "English Courses",
    "date": "January 4, 2027",
    "image": "/images/course_english_spoken.webp"
},
{
    "id": 47,
    "title": "March 2027 SAT: 8-Week Study Plan for UAE Students",
    "excerpt": "Preparing for the March 6, 2027 SAT in the UAE? Follow an eight-week study plan, practice with Bluebook, review Math and Reading & Writing, and plan registration.",
    "category": "SAT Preparation",
    "path": "/article/march-sat-2027-study-plan-uae",
    "coursePath": "/sat-preparation-sharjah",
    "courseLabel": "SAT Course",
    "date": "December 30, 2026",
    "image": "/images/sat_v2.webp"
},
    {
        id: 46,
        title: "How to Prepare for the November SAT (& December SAT): Study Plan, Practice Tests & Score Calculator",
        excerpt: "Comprehensive high-scorer roadmap for the November and December SAT: interactive adaptive score calculator, 4-week sprint schedule, official Bluebook practice test drills, and Desmos speed hacks.",
        category: "SAT Preparation",
        path: "/article/how-to-prepare-for-november-sat-score-calculator",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 31, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 45,
        title: "How to Register for the November SAT: Step-by-Step Registration Guide, Deadlines & Test Centers",
        excerpt: "Official registration walkthrough for UAE students taking the November SAT or December SAT. Avoid registration traps, compare Sharjah and Dubai test centers, and check fees in AED.",
        category: "SAT Registration & Prep",
        path: "/article/how-to-register-for-november-sat-step-by-step-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 31, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 44,
        title: "What Does SAT Stand For? Digital SAT Explained for UAE Students",
        excerpt: "Learn what the SAT acronym means, how the 2 hour 14 minute digital exam is structured, scoring scale from 400 to 1600, and why it is critical for UAE university admissions.",
        category: "Digital SAT Explained",
        path: "/article/what-does-sat-stand-for-digital-sat-explained",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 25, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 43,
        title: "SAT English & Reading & Writing: What Students Need to Practice",
        excerpt: "Breakdown of the 4 verbal domains: Information & Ideas, Craft & Structure, Grammar Conventions, and Rhetorical Synthesis note-taking shortcuts.",
        category: "SAT Reading & Writing",
        path: "/article/sat-english-reading-writing-practice-guide",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 24, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 42,
        title: "SAT Requirements for UAE & Top International Universities (2026–2027)",
        excerpt: "Compare minimum cutoffs and competitive score bands for American University of Sharjah, Khalifa University, NYU Abu Dhabi, and Ivy League benchmarks like Harvard.",
        category: "University Admissions",
        path: "/article/sat-requirements-uae-top-universities-harvard",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 23, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 41,
        title: "SAT Prep Options in the UAE: What to Compare Before Choosing an Academy",
        excerpt: "A parent and student guide to evaluating SAT coaching across Sharjah and Dubai. Compare licensing, batch size, adaptive software, and mentorship models objectively.",
        category: "SAT Academy Guide",
        path: "/article/sat-prep-options-uae-academy-comparison",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 22, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 40,
        title: "Khan Academy SAT vs Structured SAT Coaching: Which Approach Fits You?",
        excerpt: "An objective, practical guide exploring the strengths of Khan Academy’s official free platform and when UAE students benefit from structured, teacher-led coaching.",
        category: "SAT Prep Comparison",
        path: "/article/khan-academy-sat-vs-structured-coaching",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 21, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 39,
        title: "SAT Math Practice: Questions, Strategy & Common Traps",
        excerpt: "Master the trickiest question types on the Digital SAT Math section: discriminant constants, extraneous solutions, function shifts, and Desmos verification shortcuts.",
        category: "SAT Math Practice",
        path: "/article/sat-math-practice-questions-traps-guide",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 20, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 38,
        title: "How to Ace the SAT: A 30/60/90-Day Preparation Plan for UAE Students",
        excerpt: "A comprehensive, step-by-step preparation blueprint tailored for UAE students. Master pacing strategies, score target benchmarks (1400–1550+), and school curriculum balance.",
        category: "SAT Study Roadmap",
        path: "/article/how-to-ace-sat-study-plan-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 19, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 37,
        title: "SAT Suite Question Bank: How to Practice Effectively in UAE",
        excerpt: "Access thousands of official College Board practice questions. Learn how to filter by skill, avoid spoiling official Bluebook practice tests, and build an error-tracking system.",
        category: "SAT Question Bank",
        path: "/article/sat-suite-question-bank-practice-guide",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 18, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 36,
        title: "Desmos SAT Guide: Top Calculator Strategies for Digital SAT Math",
        excerpt: "Unlock the full power of the built-in Desmos graphing calculator. Learn regression formulas, slider hacks, root-finding shortcuts, and system-solving tricks for an 800 Math score.",
        category: "SAT Math & Desmos",
        path: "/article/desmos-sat-guide-math-calculator-strategies",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 17, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 35,
        title: "Bluebook SAT Guide: How the Digital SAT Test App Works",
        excerpt: "Master the official College Board testing application. Explore built-in test tools, adaptive module routing, approved device requirements, and exam-day offline protocols.",
        category: "Bluebook App Guide",
        path: "/article/bluebook-sat-guide-digital-exam-app",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 16, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 34,
        title: "SAT Dates UAE 2026–2027: October, November & December Test Dates",
        excerpt: "Complete schedule of upcoming Digital SAT exam dates in UAE, registration deadlines, Sharjah & Dubai center availability, AED test fees, and late registration rules.",
        category: "SAT Dates & Deadlines",
        path: "/article/sat-dates-uae-2026-2027-test-dates",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 15, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 33,
        title: "SAT Grammar Rules: The Complete Digital SAT Reading & Writing Guide",
        excerpt: "Master all 8 core Standard English Conventions rules tested on the Digital SAT: punctuation, semicolons, colons, dangling modifiers, and transition word strategies.",
        category: "SAT Reading & Writing",
        path: "/article/sat-grammar-rules-digital-reading-writing-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 8, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 32,
        title: "SAT Math Formula Sheet & Desmos Calculator Shortcuts (2026 Guide)",
        excerpt: "Official College Board formula reference sheet, 8 unlisted must-memorize formulas, and 6 high-speed Desmos graphing calculator hacks for an 800 math score.",
        category: "SAT Math & Desmos",
        path: "/article/sat-math-formula-sheet-desmos-calculator-guide",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "October 8, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 31,
        title: "SAT Test Centers in UAE: Sharjah vs. Dubai School List & Selection Guide",
        excerpt: "Complete list of authorized College Board SAT test centers in Sharjah and Dubai. Compare Wesgreen, ASCS, Dubai College, ASD, Saturday morning traffic, and test-day rules.",
        category: "SAT Test Centers & Advice",
        path: "/article/sat-test-centers-uae-sharjah-dubai-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 8, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 30,
        title: "How to Register for the Digital SAT in UAE: Official Step-by-Step Guide (2026–2027)",
        excerpt: "Complete guide on how to register for the SAT in UAE. College Board account setup, Sharjah & Dubai test centers, registration fees in AED, Bluebook setup, and admission tickets.",
        category: "SAT Registration & Prep",
        path: "/article/how-to-register-for-sat-exam-uae-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "October 8, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 29,
        title: "Free Digital SAT Diagnostic Assessment & Self-Evaluation Guide (2026)",
        excerpt: "Evaluate your Digital SAT readiness with our free 24-question adaptive diagnostic quiz, instant domain performance analysis, score predictor, and detailed answer explanations.",
        category: "SAT Assessment & Diagnostics",
        path: "/article/free-digital-sat-diagnostic-assessment-guide",
        coursePath: "/sat/diagnostic",
        courseLabel: "Take Diagnostic",
        date: "August 28, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 28,
        title: "Best Tuition Classes Near Me in Sharjah (2026): The Complete Neighborhood Guide to Top Coaching Centers",
        excerpt: "Find the best school tuition classes near you in Sharjah. Comprehensive guide covering Al Majaz, Al Nahda, Muwaileh, Al Qasimia & Al Khan for CBSE, IGCSE, IB & American boards.",
        category: "Academic Excellence",
        path: "/article/best-tuition-classes-near-me-sharjah",
        coursePath: "/academic-excellence",
        courseLabel: "Tuition Program",
        date: "August 18, 2026",
        image: "/images/academic_v2.webp"
    },
    {
        id: 27,
        title: "Digital SAT Preparation in Sharjah & Dubai: The Ultimate Roadmap to Scoring 1500+ in 2026",
        excerpt: "Master the Digital SAT with adaptive testing strategies, Desmos graphing calculator hacks, Reading & Writing blueprints, and proven study plans for UAE university admissions & scholarships.",
        category: "SAT Preparation",
        path: "/article/digital-sat-preparation-guide-sharjah-dubai-uae",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "August 18, 2026",
        image: "/images/sat_v2.webp"
    },
    {
        id: 26,
        title: "The Complete UAE Subject Tuition Guide: Mastering Mathematics, Sciences, Commerce & Humanities",
        excerpt: "Master core academic subjects with expert tuition in Sharjah & Dubai. In-depth guide to Maths, Physics, Chemistry, Biology, Business Studies, Accountancy, and Economics across IGCSE, CBSE, A-Level & IB.",
        category: "Academic Excellence",
        path: "/article/comprehensive-subject-tuition-guide-sharjah-dubai-uae",
        coursePath: "/academic-excellence",
        courseLabel: "Tuition Program",
        date: "August 14, 2026",
        image: "/images/academic_v2.webp"
    },
    {
        id: 25,
        title: "How to Choose the Best Tuition Classes in Sharjah & Dubai: A Parent's Guide to IGCSE, CBSE & IB Success",
        excerpt: "Discover essential criteria for choosing top school tuition in Sharjah and Dubai. Expert tips on teacher ratios, diagnostic assessments, and curriculum alignment.",
        category: "Academic Excellence",
        path: "/article/best-tuition-classes-sharjah-dubai-guide",
        coursePath: "/academic-excellence",
        courseLabel: "Tuition Program",
        date: "August 12, 2026",
        image: "/images/hero-professional.webp"
    },
    {
        id: 24,
        title: "Top Academic Tutors & School Tuition in Dubai & Sharjah, UAE: Maths, Science, English & Arabic Guide",
        excerpt: "Master core subjects with top Arabic Tutors Dubai, English Tuition Sharjah, Maths Tuition UAE, and Physics, Chemistry, Biology coaching for CBSE, IGCSE & IB boards.",
        category: "Academic Excellence",
        path: "/article/academic-excellence-tuition-dubai-sharjah-uae",
        coursePath: "/academic-excellence",
        courseLabel: "Tuition Program",
        date: "August 12, 2026",
        image: "/images/hero-professional.webp"
    },
    {
        id: 23,
        title: "The Complete Guide to Finding the Best Tuition Classes in Dubai, Sharjah & UAE",
        excerpt: "Find the best tuition classes in Dubai, Sharjah & UAE. Complete guide for IGCSE, A Levels, IB, CBSE, Maths, Science & Arabic tutors.",
        category: "Academic Excellence",
        path: "/article/complete-guide-best-tuition-classes-dubai-sharjah-uae",
        coursePath: "/contact",
        courseLabel: "Academic Consultation",
        date: "July 30, 2026",
        image: "/images/hero-professional.webp"
    },
    {
        id: 22,
        title: "Why Hiring a Digital Marketing Agency Can Transform Your Business",
        excerpt: "Discover why hiring a digital marketing agency in Sharjah & Dubai transforms businesses. Complete guide to SEO, Google Ads, Meta Ads, AI SEO & ROI.",
        category: "Digital Strategy & Growth",
        path: "/article/why-hiring-digital-marketing-agency-transform-business",
        coursePath: "/courses/professional-digital-marketing-course-sharjah-uae",
        courseLabel: "Digital Marketing Course",
        date: "July 30, 2026",
        image: "/images/digital_marketing_overview.webp"
    },
    {
        id: 21,
        title: "How to Choose the Best Digital Marketing Institute in Sharjah, Dubai and the UAE",
        excerpt: "Learn how to choose the best digital marketing institute in Sharjah, Dubai and the UAE. Compare SEO, Google Ads, Meta Ads, social media and AI marketing training.",
        category: "Career & Courses",
        path: "/article/how-to-choose-best-digital-marketing-institute-sharjah-dubai-uae",
        coursePath: "/courses/professional-digital-marketing-course-sharjah-uae",
        courseLabel: "Digital Marketing Course",
        date: "July 22, 2026",
        image: "/images/digital_marketing_overview.webp"
    },
    {
        id: 20,
        title: "Professional Digital Marketing Course in Sharjah, UAE - Complete Overview",
        excerpt: "Master SEO, Google Ads, Social Media Marketing, AI Marketing & Lead Generation with our Professional Digital Marketing Course.",
        category: "Career & Courses",
        path: "/article/professional-digital-marketing-course-overview",
        coursePath: "/courses/professional-digital-marketing-course-sharjah-uae",
        courseLabel: "Digital Marketing Course",
        date: "July 19, 2026",
        image: "/images/course-marketing.webp"
    },
    {
        id: 19,
        title: "Best Digital Marketing Course in UAE: How to Choose the Right Training Institute",
        excerpt: "Looking for the best digital marketing course in Sharjah, Dubai, or the UAE? Learn how to choose the right institute covering SEO, Google Ads, and more.",
        category: "Career & Courses",
        path: "/article/best-digital-marketing-course-uae",
        coursePath: "/courses/professional-digital-marketing-course-sharjah-uae",
        courseLabel: "Digital Marketing Course",
        date: "July 19, 2026",
        image: "/images/course-marketing.webp"
    },
    {
        id: 18,
        title: "The Ultimate Guide to Mastering Digital Marketing in Dubai & Sharjah",
        excerpt: "Learn SEO, Google Ads, and Meta Ads to boost your career in the UAE. Discover why digital marketing is the most in-demand skill in Dubai and Sharjah.",
        category: "Career & Courses",
        path: "/article/digital-marketing-seo-guide-uae",
        coursePath: "/courses/professional-digital-marketing-course-sharjah-uae",
        courseLabel: "Digital Marketing Course",
        date: "July 14, 2026",
        image: "/images/course-marketing.webp"
    },
    {
        id: 17,
        title: "How to Improve Your English for Better Career Opportunities in the UAE",
        excerpt: "Mastering English is the primary bridge to professional success in Dubai and Sharjah. Learn practical ways to improve your communication and land your dream job.",
        category: "Career & Courses",
        path: "/article/improve-english-better-jobs",
        coursePath: "/spoken-english",
        courseLabel: "English Courses",
        date: "May 19, 2026",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 16,
        title: "AI Skills Every Student Needs: Preparing for the Future of Work",
        excerpt: "Master the essential AI skills needed for academic success and future careers in the UAE. From prompt engineering to AI ethics for students.",
        category: "AI & Technology",
        path: "/article/ai-skills-every-student-needs",
        coursePath: "/ai-course",
        courseLabel: "AI Course",
        date: "May 18, 2026",
        image: "/images/ai_v2.webp"
    },
    {
        id: 15,

        title: "How Digital Marketing Can Increase Your Salary: UAE Career Guide",
        excerpt: "Discover how mastering digital marketing in Dubai and Sharjah can lead to significant salary growth and career opportunities in the UAE's digital economy.",
        category: "Career & Courses",
        path: "/article/digital-marketing-salary-increase-uae",
        coursePath: "/professional-marketing-course",
        courseLabel: "Marketing Course",
        date: "May 17, 2026",
        image: "/images/course-marketing.webp"
    },

    {
        id: 14,
        title: "Best Professional Certifications UAE for Career Growth",
        excerpt: "Accelerate your career in 2026 with the most in-demand professional certifications in UAE and Sharjah. From ACCA and HR to AI and Corporate Tax.",
        category: "Career & Courses",
        path: "/article/best-professional-certifications-uae",
        coursePath: "/professional-certifications",
        courseLabel: "View All",
        date: "May 16, 2026",
        image: "/images/hero-professional.webp"
    },

    {
        id: 13,
        title: "Why You Are Not Getting Hired in UAE: 5 Common Mistakes & How to Fix Them",
        excerpt: "Struggling to land interviews in Dubai or Sharjah? Explore the top reasons candidates fail in the UAE job market and how to optimize your strategy.",
        category: "Career & Courses",
        path: "/article/why-not-getting-hired-uae",
        coursePath: "/contact",
        courseLabel: "Get Advisor",
        date: "May 15, 2026",
        image: "/images/hero_new_1.webp"
    },
    {
        id: 12,
        title: "Best AI Courses in Dubai: Mastering the Future of Innovation",
        excerpt: "Dubai is the global hub for AI. Discover the best AI courses in Dubai and master prompt engineering, Generative AI, and tech automation today.",
        category: "AI & Technology",
        path: "/article/best-ai-courses-dubai",
        coursePath: "/ai-course",
        courseLabel: "AI Course",
        date: "May 15, 2026",
        image: "/images/AI-ML.webp"
    },
    {
        id: 0,
        title: "Top Skills in UAE for 2026: AI, Digital Marketing, SAT & Future Careers",
        excerpt: "Master the most in-demand skills in UAE for 2026. From AI and Digital Marketing to academic excellence with SAT, discover how to future-proof your career today.",
        category: "Career & Courses",
        path: "/article/top-skills-uae-2026",
        coursePath: "/courses",
        courseLabel: "View Courses",
        date: "May 08, 2026",
        image: "/images/article-future-skills-uae.webp"
    },
    {
        id: 1,
        title: "SAT Coaching in Sharjah: A Complete Guide to Scoring Higher in 2026",
        excerpt: "Discover proven SAT coaching strategies in Sharjah and learn how structured preparation can help you achieve higher scores and secure admission to top universities.",
        category: "SAT Preparation",
        path: "/article/sat-coaching-sharjah",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "Apr 26, 2026",
        image: "/images/h1.webp"
    },
    {
        id: 2,
        title: "How to Score 1300+ on the SAT in 2026",
        excerpt: "Unlock your academic potential with advanced SAT preparation in Sharjah. This guide breakdown the roadmap top achievers use to secure scores of 1300 and beyond.",
        category: "SAT Preparation",
        path: "/article/sat-score-1300-guide",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "Apr 25, 2026",
        image: "/images/h2.webp"
    },
    {
        id: 3,
        title: "IELTS Training in Dubai: Your Guide to Academic Success",
        excerpt: "Excel in your language proficiency goals with comprehensive IELTS training in Dubai. Learn the specific techniques required to secure high band scores for global migration.",
        category: "IELTS Training",
        path: "/article/ielts-dubai-guide",
        coursePath: "/ielts-course",
        courseLabel: "IELTS Course",
        date: "Apr 24, 2026",
        image: "/images/h3.webp"
    },
    {
        id: 4,
        title: "SAT vs IELTS: Which Exam Do You Need for Studying Abroad?",
        excerpt: "Understanding the difference between academic and language proficiency tests in the UAE is crucial. We break down which exam fits your specific international goals.",
        category: "SAT Preparation",
        path: "/article/sat-vs-ielts-guide",
        coursePath: "/courses",
        courseLabel: "Explore All",
        date: "Apr 23, 2026",
        image: "/images/h1.webp"
    },
    {
        id: 5,
        title: "ACCA Coaching in UAE: Benefits of Certification in 2026",
        excerpt: "Accelerate your finance career with premier ACCA coaching in UAE. Gain the global professional certification needed to lead and excel in the accounting industry.",
        category: "Career & Courses",
        path: "/article/acca-coaching-uae-benefits",
        coursePath: "/acca-course",
        courseLabel: "ACCA Course",
        date: "Apr 22, 2026",
        image: "/images/h2.webp"
    },
    {
        id: 6,
        title: "AI Courses in Sharjah: Why Mastering AI is Essential",
        excerpt: "Future-proof your career with professional AI courses in Sharjah. Master the latest artificial intelligence tools to stay competitive in the UAE's job market.",
        category: "AI & Technology",
        path: "/article/ai-courses-sharjah-essential",
        coursePath: "/ai-course",
        courseLabel: "AI Course",
        date: "Apr 21, 2026",
        image: "/images/h3.webp"
    },
    {
        id: 7,
        title: "Common SAT Mistakes Students in UAE Make & How to Avoid Them",
        excerpt: "Small errors can cost big points on your exam. Identify the most frequent pitfalls students face in the UAE and how our expert SAT coaching helps you navigate them.",
        category: "SAT Preparation",
        path: "/article/common-sat-mistakes",
        coursePath: "/sat-preparation-sharjah",
        courseLabel: "SAT Course",
        date: "Apr 20, 2026",
        image: "/images/h1.webp"
    },
    {
        id: 8,
        title: "How to Improve Your IELTS Band Score: Expert Strategies",
        excerpt: "Stuck at a lower band? Our IELTS specialists in Sharjah share high-impact strategies to help you reach a Band 7.5 or 8.0 through targeted practice and feedback.",
        category: "IELTS Training",
        path: "/article/improve-ielts-band-score",
        coursePath: "/ielts-course",
        courseLabel: "IELTS Course",
        date: "Apr 19, 2026",
        image: "/images/h2.webp"
    },
    {
        id: 9,
        title: "Professional Courses in Sharjah: Career Growth Guide",
        excerpt: "Sharjah is a hub for professional development. Explore the courses that are currently driving the most significant career jumps and salary growth in the UAE.",
        category: "Career & Courses",
        path: "/article/professional-courses-sharjah-growth",
        coursePath: "/professional-certifications",
        courseLabel: "View Courses",
        date: "Apr 18, 2026",
        image: "/images/h3.webp"
    },
    {
        id: 10,
        title: "Best Training Institute in Sharjah for Your Career",
        excerpt: "Not all certificates are equal in the UAE. Learn what to look for in a training institute in Sharjah—from accreditation to expertise—to ensure your education is an investment.",
        category: "Career & Courses",
        path: "/article/best-training-institute-sharjah",
        coursePath: "/courses",
        courseLabel: "Find Courses",
        date: "Apr 17, 2026",
        image: "/images/h1.webp"
    },
    {
        id: 11,
        title: "Choose the Right Course in UAE: A Guide to Excellence",
        excerpt: "Matching your skills to market demand is the key to success. This guide helps you navigate the UAE's academic landscape to find your perfect fit for professional growth.",
        category: "Career & Courses",
        path: "/article/choose-right-course-uae",
        coursePath: "/courses",
        courseLabel: "Career Paths",
        date: "Apr 16, 2026",
        image: "/images/h2.webp"
    }
];

const CATEGORIES_DATA = [
    { id: "All", en: "All", ar: "الكل" },
    { id: "AI & Technology", en: "AI & Technology", ar: "الذكاء الاصطناعي والتكنولوجيا" },
    { id: "SAT Preparation", en: "SAT Preparation", ar: "التحضير لاختبار SAT" },
    { id: "Academic Excellence", en: "Academic Excellence", ar: "التميز الأكاديمي" },
    { id: "Digital Strategy & Growth", en: "Digital Strategy & Growth", ar: "التسويق الرقمي واستراتيجيات النمو" },
    { id: "IELTS Training", en: "IELTS Training", ar: "تدريب اختبار IELTS" },
    { id: "Career & Courses", en: "Career & Courses", ar: "المسار المهني والدورات" }
];

const AI_KEYWORD_REGEX = /\b(ai|artificial intelligence|generative ai|machine learning|prompt engineering)\b/i;

const Articles = () => {
    const { lang } = useLanguage();
    const isAr = lang === 'ar';

    const [activeCategory, setActiveCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const articlesPerPage = 9;

    const filteredArticles = activeCategory === "All" 
        ? articles 
        : articles.filter(article => {
            if (activeCategory === "SAT Preparation") {
                return (
                    article.category === "SAT Preparation" ||
                    article.category.toLowerCase().includes("sat") ||
                    article.category.includes("Bluebook") ||
                    article.category.includes("University Admissions") ||
                    article.title.toLowerCase().includes("sat")
                );
            }
            if (activeCategory === "AI & Technology") {
                return (
                    article.category === "AI & Technology" ||
                    AI_KEYWORD_REGEX.test(article.title) ||
                    AI_KEYWORD_REGEX.test(article.category) ||
                    /(?:^|\/|-)ai(?:-|\/|$)/i.test(article.path)
                );
            }
            if (activeCategory === "Career & Courses") {
                return (
                    article.category === "Career & Courses" ||
                    article.category === "AI & Technology"
                );
            }
            if (activeCategory === "Digital Strategy & Growth") {
                return (
                    article.category === "Digital Strategy & Growth" ||
                    article.title.toLowerCase().includes("marketing") ||
                    article.category.toLowerCase().includes("marketing")
                );
            }
            return article.category === activeCategory;
        });

    const indexOfLastArticle = currentPage * articlesPerPage;
    const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
    const currentArticles = filteredArticles.slice(indexOfFirstArticle, indexOfLastArticle);
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

    const handleCategoryChange = (cat) => {
        setActiveCategory(cat);
        setCurrentPage(1);
    };

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <main className="articles-page">
            <SEO />

            {/* Hero Section */}
            <section className="articles-hero">
                <div className="container">
                    <span className="badge">{isAr ? 'معهد تدريب رائد في الشارقة' : 'Leading Training Institute in Sharjah'}</span>
                    <h1>{isAr ? <>أحدث المقالات <span className="text-gradient">والأدلة التعليمية</span></> : <>Educational <span className="text-gradient">Insights & Guides</span></>}</h1>
                    <p>
                        {isAr
                            ? 'تابع أحدث النصائح والرؤى الاحترافية حول التحضير للاختبارات الدولية والشهادات المهنية والتميز الأكاديمي في الإمارات.'
                            : 'Stay updated with expert perspectives on test preparation, professional certifications, and academic excellence in the UAE.'}
                    </p>
                </div>
            </section>

            {/* SEO Intro Content */}
            <section className="articles-intro-section">
                <div className="container">
                    <div className="articles-intro-card">
                        <h2>{isAr ? <>بوابتك نحو <span className="text-gradient">النمو الأكاديمي والمهني</span></> : <>Your Hub for <span className="text-gradient">Academic & Professional Growth</span></>}</h2>
                        <p>
                            {isAr
                                ? 'مرحباً بكم في منصة مقالات وأدلة أكاديمية نطاق، المصدر الرائد للطلاب والمهنيين الباحثين عن التميز والنتائج الحقيقية في الشارقة ودولة الإمارات. مقالاتنا مصممة لربط التعليم الأكاديمي بالنجاح المهني الفعلي.'
                                : 'Welcome to the Nitaq Academy insights portal, the premier resource for students and professionals seeking a training institute in Sharjah that delivers real results. Our expert-curated articles are designed to bridge the gap between classroom learning and career success in the dynamic UAE market.'}
                        </p>
                        <p>
                            {isAr
                                ? 'سواء كنت تبحث عن استراتيجيات اختبار Digital SAT للقبول بأرقى الجامعات، أو دورات IELTS لتحقيق درجة Band 7.5+ للهجرة والدراسة، أو أحدث المؤهلات المهنية في الذكاء الاصطناعي والمحاسبة والضرائب — نوفر لك أدلة تفصيلية وإرشادات عملية.'
                                : 'Whether you are looking for high-impact SAT coaching in Sharjah to secure admission to top global universities, or specialized IELTS training in UAE to achieve your target band scores for migration and study, our guides provide actionable strategies and proven techniques.'}
                        </p>
                        <div className="quick-links-row">
                            <Link to="/sat-preparation-sharjah" className="quick-link-item">{isAr ? '👈 استكشف دورة SAT في الشارقة' : '👉 Explore SAT Coaching in Sharjah'}</Link>
                            <Link to="/ielts-course" className="quick-link-item">{isAr ? '👈 تدريب IELTS في الإمارات' : '👉 Join IELTS Training in Dubai'}</Link>
                            <Link to="/courses" className="quick-link-item">{isAr ? '👈 تصفح جميع الدورات في الإمارات' : '👉 Browse All Courses in UAE'}</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="category-filter-section">
                <div className="container">
                    <div className="filter-wrapper">
                        <div className="filter-label">
                            <Filter size={18} />
                            <span>{isAr ? 'تصفية حسب الاهتمام:' : 'Filter by Interest:'}</span>
                        </div>
                        <div className="filter-buttons">
                            {CATEGORIES_DATA.map(cat => (
                                <button 
                                    key={cat.id} 
                                    className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange(cat.id)}
                                >
                                    {isAr ? cat.ar : cat.en}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="articles-grid-section">
                <div className="container">
                    <div className="articles-grid">
                        {currentArticles.map((article) => (
                            <div key={article.id} className="article-card">
                                <Link to={article.path} className="article-card-image-link">
                                    <div className="article-card-image">
                                        <img src={article.image} alt={article.title} />
                                        <span className="article-card-badge">{article.category}</span>
                                    </div>
                                </Link>
                                <div className="article-card-content">
                                    <div className="article-card-meta">
                                        <span><Calendar size={14} /> {article.date}</span>
                                        <span><User size={14} /> {isAr ? 'فريق تحرير نطاق' : 'Nitaq Editorial'}</span>
                                    </div>
                                    <Link to={article.path} className="article-title-link">
                                        <h3>{article.title}</h3>
                                    </Link>
                                    <p>{article.excerpt}</p>
                                    
                                    <div className="article-card-actions">
                                        <Link to={article.path} className="read-more-inline">
                                            {isAr ? 'قراءة الدليل' : 'Read Guide'} <ArrowRight size={16} />
                                        </Link>
                                        <Link to={article.coursePath} className="card-course-btn">
                                            {article.courseLabel} <ExternalLink size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredArticles.length === 0 && (
                        <div className="no-results text-center">
                            <p>{isAr ? 'لم يتم العثور على مقالات في هذا القسم حالياً.' : 'No articles found in this category. Please try another one.'}</p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="pagination-wrapper" style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px', flexWrap: 'wrap' }}>
                            <button 
                                onClick={() => paginate(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="btn btn-outline btn-sm"
                                style={{ padding: '8px 16px', borderRadius: '8px', opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                            >
                                {isAr ? 'السابق' : 'Previous'}
                            </button>
                            
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => paginate(i + 1)}
                                    className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline'}`}
                                    style={{ padding: '8px 16px', borderRadius: '8px' }}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button 
                                onClick={() => paginate(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="btn btn-outline btn-sm"
                                style={{ padding: '8px 16px', borderRadius: '8px', opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
                            >
                                {isAr ? 'التالي' : 'Next'}
                            </button>
                        </div>
                    )}

                    {/* Bottom CTA for SEO Hub */}
                    <div className="articles-bottom-cta">
                        <h3>{isAr ? 'جاهز لبدء رحلتك التعليمية؟' : 'Ready to Start Your Journey?'}</h3>
                        <p>{isAr ? 'انضم إلى نخبة الطلاب والمهنيين الناجحين في المركز التدريبي الأكثر ثقة في الشارقة.' : 'Join thousands of successful students at the most trusted training institute in Sharjah.'}</p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary">{isAr ? 'حجز استشارة مجانية' : 'Book Free Consultation'}</Link>
                            <Link to="/courses" className="btn btn-outline">{isAr ? 'استعراض دليل الدورات' : 'Explore Course Catalog'}</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Articles;
