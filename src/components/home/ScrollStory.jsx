import { Check, ArrowUpRight, GraduationCap, ShoppingCart, BrainCircuit, Languages } from 'lucide-react';
import { Link } from '../../i18n/Link';
import { useLanguage } from '../../i18n/context';

const heroTracks = [
  ['/sat-preparation-sharjah', GraduationCap],
  ['/courses/professional-digital-marketing-course-sharjah-uae', ShoppingCart],
  ['/ai-course', BrainCircuit],
  ['/language-trainings', Languages],
];
import Actions from './Actions';
import WarpGridCanvas from './WarpGridCanvas';

export default function ScrollStory({ c }) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  return (
    <section className="nh-story" aria-labelledby="nh-hero-title">
      {/* Clean ambient hero atmosphere with soft gradient */}
      <div className="nh-atmosphere" aria-hidden="true">
        <WarpGridCanvas />
        <span className="nh-orbit nh-orbit-one" />
        <span className="nh-orbit nh-orbit-two" />
      </div>

      <div className="nh-story-inner nh-hero-grid">
        {/* ── Left: Content ── */}
        <div className="nh-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <p className="nh-eyebrow" style={{ margin: 0 }}>
              <span className="nh-dot" />
              {c.eyebrow}
            </p>
            {c.lastUpdated && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#86efac', background: 'rgba(34, 197, 94, 0.12)', border: '1px solid rgba(34, 197, 94, 0.3)', padding: '2px 10px', borderRadius: '100px', fontWeight: 600 }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22c55e' }} />
                <time dateTime="2026-10-21">{c.lastUpdated}</time>
              </span>
            )}
          </div>

          <h1 id="nh-hero-title" className="nh-hero-h1">
            {c.title.map((line, i) => (
              <span
                className={`nh-line${i > 0 ? ' nh-heading-soft' : ''}`}
                key={line}
              >
                {line}
              </span>
            )).reduce((prev, curr) => [prev, ' ', curr])}
          </h1>

          <p className="nh-hero-intro">
            {c.intro}
          </p>

          <Actions c={c} />

          <ul className="nh-trust" aria-label="Key benefits">
            {c.trust.map(item => (
              <li key={item}>
                <Check size={13} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="nh-hero-track-grid" aria-label={isAr ? 'برامجنا الرئيسية' : 'Featured courses'}>
            {c.highlights.map(([title, subtitle], index) => {
              const [path, Icon] = heroTracks[index];
              return <Link to={path} className="nh-hero-track" key={path}>
                <Icon className="nh-hero-track-icon" size={22} aria-hidden="true" />
                <span><strong>{title}</strong><small>{subtitle}</small></span>
                <ArrowUpRight size={14} className="nh-track-arrow" aria-hidden="true" />
              </Link>;
            })}
          </div>
        </div>

        <div className="nh-journey-visual">
          <figure className="nh-journey-card">
            <div className="nh-journey-art">
              <img
                src="/nitaq/hero/learning-to-career.webp"
                alt={isAr ? 'صورة توضيحية لطالبين يتعلمان، مع مشاهد تطلعية للتخرج والعمل المهني' : 'Illustration of two learners collaborating, with aspirational graduation and professional career scenes'}
                width="1120" height="840" loading="eager" fetchPriority="high" decoding="async"
              />
              <div className="nh-journey-art-shade" aria-hidden="true" />
              <div className="nh-journey-floating" aria-hidden="true">
                <GraduationCap size={22} /><ShoppingCart size={22} /><BrainCircuit size={22} /><Languages size={22} />
              </div>
            </div>
            <figcaption className="nh-journey-caption">
              <div className="nh-journey-steps">
                <span>{isAr ? 'تعلّم' : 'Learn'}</span><ArrowUpRight size={16} aria-hidden="true" />
                <span>{isAr ? 'طبّق' : 'Apply'}</span><ArrowUpRight size={16} aria-hidden="true" />
                <span>{isAr ? 'تطوّر' : 'Grow'}</span>
              </div>
              <small>{isAr ? 'رحلة تعلّم نحو المستقبل · صورة توضيحية' : 'Your learning journey · illustrative image'}</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
