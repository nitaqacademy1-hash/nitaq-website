import { GraduationCap, ShoppingCart, BrainCircuit, Languages, ArrowUpRight } from 'lucide-react';
import { Link } from '../../i18n/Link';
import { useLanguage } from '../../i18n/context';

const icons = [GraduationCap, ShoppingCart, BrainCircuit, Languages];
const courses = [
  [['/sat-preparation-sharjah', 'Digital SAT', 'SAT الرقمي'], ['/ielts-course', 'IELTS', 'IELTS']],
  [['/courses/professional-digital-marketing-course-sharjah-uae', 'Digital Marketing & E-commerce', 'التسويق الرقمي والتجارة الإلكترونية']],
  [['/ai-course', 'Artificial Intelligence', 'الذكاء الاصطناعي'], ['/ai-robotics-kids', 'AI & Robotics for Kids', 'الذكاء الاصطناعي والروبوت للأطفال']],
  [['/spoken-english', 'Spoken English', 'الإنجليزية'], ['/spoken-arabic', 'Spoken Arabic', 'العربية'], ['/german', 'German', 'الألمانية'], ['/spanish', 'Spanish', 'الإسبانية'], ['/french', 'French', 'الفرنسية'], ['/language-trainings', 'All language courses', 'جميع دورات اللغات']]
];

export default function Programs({ c }) {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  return (
    <section id="programs" className="nh-section nh-flagships" aria-labelledby="nh-programs-title">
      <div className="nh-container">
        <div className="nh-section-heading nh-reveal">
          <h2 id="nh-programs-title">{ar ? 'برامجنا الرئيسية' : 'Our flagship training programs'}</h2>
          <p>{ar ? 'اختر مسارك وتواصل معنا لمعرفة المواعيد والرسوم.' : 'Choose your learning path and enquire about upcoming batches and fees.'}</p>
        </div>
        <div className="nh-flagship-grid">
          {c.programs.map(([title, body], index) => {
            const Icon = icons[index];
            return (
              <article className="nh-flagship-card" key={title}>
                <div className="nh-flagship-icon" aria-hidden="true"><Icon size={43} strokeWidth={1.6} /></div>
                <h3>{title}</h3>
                <p>{body}</p>
                <ul className="nh-flagship-links">
                  {courses[index].map(([path, en, arLabel]) => (
                    <li key={path}><Link to={path}><span>{ar ? arLabel : en}</span><ArrowUpRight size={17} aria-hidden="true" /></Link></li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <div className="nh-flagship-secondary">
          <Link className="nh-flagship-button" to="/professional-certifications">{ar ? 'استكشف الدورات المهنية' : 'Explore Professional Training'} <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link className="nh-flagship-all" to="/courses">{ar ? 'عرض جميع الدورات' : 'View all courses'}</Link>
        </div>
      </div>
    </section>
  );
}
