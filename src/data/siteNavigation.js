// One navigation map for the homepage, course pages and footer. All paths are
// existing routes; the localized Link component supplies reviewed /ar paths.
const item = (path, en, ar) => ({ path, label: { en, ar } });

export const primaryNavigation = [
  {
    id: 'sat', path: '/sat-preparation-sharjah', label: { en: 'SAT & IELTS', ar: 'SAT وIELTS' },
    groups: [{ label: { en: 'Start here', ar: 'ابدأ هنا' }, links: [
      item('/sat/diagnostic', 'Free SAT diagnostic', 'تقييم SAT المجاني'),
      item('/ielts-course', 'IELTS preparation', 'التحضير لاختبار IELTS'),
      item('/sat-preparation-dubai', 'SAT preparation in Dubai', 'التحضير لاختبار SAT في دبي')
    ] }]
  },
  {
    id: 'digital', path: '/courses/professional-digital-marketing-course-sharjah-uae', label: { en: 'Digital Marketing & AI', ar: 'التسويق الرقمي والذكاء الاصطناعي' },
    groups: [{ label: { en: 'Digital skills', ar: 'المهارات الرقمية' }, links: [
      item('/courses/professional-digital-marketing-course-sharjah-uae', 'Digital Marketing & E-commerce', 'التسويق الرقمي والتجارة الإلكترونية'),
      item('/ai-course', 'Artificial Intelligence', 'الذكاء الاصطناعي'),
      item('/ai-robotics-kids', 'AI & Robotics for Kids', 'الذكاء الاصطناعي والروبوت للأطفال')
    ] }]
  },
  {
    id: 'languages', path: '/language-trainings', label: { en: 'Language Training', ar: 'تدريب اللغات' },
    groups: [
      { label: { en: 'Language courses', ar: 'دورات اللغات' }, links: [
        item('/spoken-english', 'English', 'الإنجليزية'), item('/spoken-arabic', 'Arabic', 'العربية'),
        item('/french', 'French', 'الفرنسية'), item('/spanish', 'Spanish', 'الإسبانية'), item('/german', 'German', 'الألمانية')
      ] },
      { label: { en: 'English exams', ar: 'اختبارات اللغة الإنجليزية' }, links: [
        item('/ielts-course', 'IELTS', 'IELTS'), item('/toefl-course', 'TOEFL', 'TOEFL'), item('/pte-course', 'PTE Academic', 'PTE Academic')
      ] }
    ]
  },
  {
    id: 'professional', path: '/professional-certifications', label: { en: 'Professional Courses', ar: 'الدورات المهنية' },
    groups: [
      { label: { en: 'Finance & tax', ar: 'المالية والضرائب' }, links: [
        item('/acca-course', 'ACCA', 'ACCA'), item('/cma-course', 'CMA', 'CMA'), item('/cpa-course', 'CPA', 'CPA'),
        item('/uae-corporate-tax', 'UAE Corporate Tax', 'ضريبة الشركات'), item('/uae-vat', 'UAE VAT', 'ضريبة القيمة المضافة'),
        item('/finance-courses', 'All finance courses', 'جميع الدورات المالية')
      ] },
      { label: { en: 'Tech & AI', ar: 'التقنية والذكاء الاصطناعي' }, links: [
        item('/ai-course', 'AI & Machine Learning', 'الذكاء الاصطناعي'), item('/cybersecurity-course-sharjah', 'Cybersecurity', 'الأمن السيبراني'),
        item('/software-engineering-diploma-sharjah', 'Software Engineering', 'هندسة البرمجيات'), item('/power-bi-excel', 'Power BI & Excel', 'Power BI و Excel'),
        item('/courses/professional-digital-marketing-course-sharjah-uae', 'Digital Marketing', 'التسويق الرقمي'),
        item('/data-management', 'Data Management', 'إدارة البيانات'),
        item('/ai-robotics-kids', 'AI & Robotics for Kids', 'الروبوت للأطفال')
      ] },
      { label: { en: 'Business & HR', ar: 'الأعمال والموارد البشرية' }, links: [
        item('/corporate-trainings', 'Corporate Training', 'التدريب المؤسسي'), item('/chrm', 'CHRM', 'CHRM'),
        item('/hrm-courses', 'HRM', 'HRM'), item('/soft-skills-training', 'Soft Skills', 'المهارات الشخصية'),
        item('/sales-negotiations', 'Sales & Negotiation', 'المبيعات والتفاوض'), item('/professional-marketing-course', 'Professional Marketing', 'التسويق الاحترافي'),
        item('/cpcd-courses', 'CPCD', 'CPCD')
      ] },
      { label: { en: 'Other preparation', ar: 'اختبارات وبرامج أخرى' }, links: [
        item('/gmat-preparation', 'GMAT', 'GMAT'), item('/gre-preparation', 'GRE', 'GRE'),
        item('/foundation-jee-neet', 'JEE / NEET Foundation', 'التأسيس JEE / NEET'),
        item('/test-preparations', 'All test preparation', 'جميع اختبارات القبول'), item('/academic-excellence', 'School subject support', 'الدعم الدراسي'), item('/courses', 'All courses', 'جميع الدورات')
      ] }
    ]
  },
  { id: 'about', path: '/about', label: { en: 'About Us', ar: 'من نحن' } },
  { id: 'resources', path: '/articles', label: { en: 'Resources', ar: 'المقالات' } }
];

export const navigationLabel = (entry, lang) => entry.label[lang] || entry.label.en;
