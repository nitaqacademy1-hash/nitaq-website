import CourseLayout from '../../components/CourseLayout';
import SEO from '../../components/SEO';
import { Link } from '../../i18n/Link';
import { useLanguage } from '../../i18n/context';
import { languageCommon, languageCourses } from '../../data/languageCourseContent';

export default function LanguageCourse({ course }) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const locale = isAr ? 'ar' : 'en';
  const courseData = languageCourses[course];
  const current = courseData[locale];
  const shared = languageCommon[locale];
  const faqSchema = current.faqs.map(([question, answer]) => ({ question, answer }));
  const infoData = isAr
    ? { 'المستويات': current.levels, 'التركيز': current.focus, 'نمط الدراسة': shared.mode, 'المقر': shared.location }
    : { Levels: current.levels, Focus: current.focus, Mode: shared.mode, Location: shared.location };
  return (
    <>
      <SEO title={current.metaTitle} description={current.description} ogImage={courseData.image} faqSchema={faqSchema} />
      <CourseLayout title={courseData.en.title} subtitle={courseData.en.subtitle} infoData={infoData} heroImage={courseData.image}
        localizedContent
        localizedHero={{title: current.title, subtitle: current.subtitle, eyebrow: isAr ? 'تدريب اللغات · الشارقة' : 'LANGUAGE TRAINING · SHARJAH', badgeTitle: isAr ? 'تعلّم عملي' : 'Practical Language Learning', badgeSubtitle: current.focus}}>
        <div className="content-card">
          <h2>{isAr ? 'عن الدورة' : 'About the course'}</h2>
          <p>{current.overview}</p>
        </div>
        <div className="content-card">
          <h2>{shared.subjects}</h2>
          <div className="tracks-grid">
            {current.tracks.map(([heading, description, items], index) => (
              <div key={heading} className="feature-item" style={{borderTop: '4px solid ' + (index % 2 ? 'var(--accent-color)' : 'var(--primary-color)')}}>
                <h3>{heading}</h3><p style={{fontWeight:600, margin:'8px 0 14px'}}>{description}</p>
                <ul className="styled-list">{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="content-card"><h2>{shared.audience}</h2><ul className="styled-list">{current.audienceList.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="content-card"><h2>{shared.formatHeading}</h2><p>{shared.formatText}</p></div>
        <div className="content-card">
          <h2>{shared.locationHeading}</h2><p>{shared.locationText}</p>
          <Link className="sat-btn-primary" to="/contact" style={{marginTop:'16px',display:'inline-flex'}}>{shared.cta} →</Link>
        </div>
        <div className="content-card"><h2>{shared.faqHeading}</h2>
          <div className="faq-accordion-group">{current.faqs.map(([question,answer]) => <details key={question} className="faq-accordion"><summary>{question}</summary><div className="faq-accordion-content"><p>{answer}</p></div></details>)}</div>
        </div>
        <div className="content-card"><h2>{shared.other}</h2><ul className="styled-list">
          {Object.entries(languageCourses).filter(([key])=>key!==course).map(([key,value])=><li key={key}><Link to={'/'+key}>{value[locale].title}</Link></li>)}
          <li><Link to="/language-trainings">{isAr?'جميع دورات اللغات':'All language courses'}</Link></li>
          {course==='spoken-english' && <li><Link to="/ielts-course">{isAr?'دورة التحضير لاختبار IELTS':'IELTS preparation'}</Link></li>}
        </ul></div>
      </CourseLayout>
    </>
  );
}
