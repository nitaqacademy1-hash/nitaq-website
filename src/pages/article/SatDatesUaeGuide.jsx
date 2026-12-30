import React, { useState } from 'react';
import { Link } from '../../i18n/Link';
import SEO from '../../components/SEO';
import { 
  Calendar, Clock, AlertCircle, CheckCircle2, MapPin, 
  ArrowRight, ShieldCheck, HelpCircle, Laptop, DollarSign, Award, ChevronRight
} from 'lucide-react';

const SatDatesUaeGuide = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  const testDates = [
  {
    "testDate": "Saturday, March 6, 2027",
    "regDeadline": "February 19, 2027",
    "lateDeadline": "February 23, 2027",
    "status": "Check availability",
    "badgeClass": "sat-badge-open",
    "badgeText": "Check seats",
    "notes": "Scheduled score release: March 19, 2027"
  },
  {
    "testDate": "Saturday, May 1, 2027",
    "regDeadline": "April 16, 2027",
    "lateDeadline": "April 20, 2027",
    "status": "Check availability",
    "badgeClass": "sat-badge-open",
    "badgeText": "Check seats",
    "notes": "Scheduled score release: May 14, 2027"
  },
  {
    "testDate": "Saturday, June 5, 2027",
    "regDeadline": "May 21, 2027",
    "lateDeadline": "May 25, 2027",
    "status": "Check availability",
    "badgeClass": "sat-badge-open",
    "badgeText": "Check seats",
    "notes": "Scheduled score release: June 21, 2027"
  }
];
  const feeTable = [
  {
    "item": "Standard international registration",
    "costAed": "~AED 408 (USD 111)",
    "details": "USD 68 base fee plus USD 43 international fee. Selected locations may charge USD 24 extra."
  },
  {
    "item": "Late registration",
    "costAed": "~AED 140 (USD 38)",
    "details": "Additional fee for registering during the late registration window."
  },
  {
    "item": "Test center change",
    "costAed": "~AED 125 (USD 34)",
    "details": "Subject to availability and the change deadline."
  },
  {
    "item": "Cancellation",
    "costAed": "USD 34 or USD 44",
    "details": "USD 34 by the change deadline; USD 44 for late cancellation before the applicable cutoff."
  }
];
  const faqs = [
  {
    "q": "When are the next SAT exam dates in the UAE in 2027?",
    "a": "The next scheduled international SAT dates are March 6, May 1 and June 5, 2027. Registration is subject to available seats."
  },
  {
    "q": "How much does the SAT cost in the UAE?",
    "a": "Through June 2027, the standard international fee is USD 111 (approximately AED 408), including the regional fee. Late registration costs an additional USD 38; selected locations may charge another USD 24."
  },
  {
    "q": "What if my preferred Sharjah or Dubai test center is full?",
    "a": "Check other dates or available centers through your College Board account. Availability varies by date and location."
  },
  {
    "q": "When will SAT scores be released in 2027?",
    "a": "Spring score release dates are March 19, May 14 and June 21, 2027, respectively. Check the College Board score release schedule for updates."
  },
  {
    "q": "Can I change my SAT test date after booking?",
    "a": "To change your test date, cancel your existing registration and register again. Cancellation fees apply; changing the test center alone costs USD 34."
  }
];

  return (
    <main className="article-details-page sat-guide-page">
      <SEO title="SAT Dates UAE 2027: Exam Dates, Deadlines & Fees | Nitaq Academy" description="Find the March, May and June 2027 SAT dates in the UAE, registration deadlines, fees in AED and score release dates. Plan your SAT preparation in Sharjah." faqSchema={faqs.map(({q, a}) => ({question: q, answer: a}))} />

      {/* Breadcrumb Navigation */}
      <div className="breadcrumb-wrapper">
        <div className="container">
          <nav className="article-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/articles">Articles</Link>
            <ChevronRight size={14} />
            <span>SAT Dates UAE 2027</span>
          </nav>
        </div>
      </div>

      <article className="sat-guide-container section-padding">
        {/* Header */}
        <div className="article-header" style={{ maxWidth: '900px', margin: '40px auto 32px' }}>
          <span className="article-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={14} /> SAT Schedule UAE (2027)
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', lineHeight: 1.25, marginTop: '12px', marginBottom: '16px' }}>
            SAT Dates UAE 2027: Exam Dates, Registration Deadlines & Fees
          </h1>
          <p className="lead-text" style={{ fontSize: '1.15rem', color: '#475569', lineHeight: 1.7, marginBottom: '24px' }}>
            The next scheduled Digital SAT exams in the UAE are March 6, May 1 and June 5, 2027. Compare registration deadlines, fees in AED, score release dates and how to check available test centers.
          </p>

          <div className="article-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '20px', alignItems: 'center' }}>
            <div className="meta-item">
              <div className="author-avatar" style={{ background: '#1a5c2e', color: 'white', fontWeight: 'bold' }}>NA</div>
              <div className="meta-text">
                <span className="meta-label">Author</span>
                <span className="meta-value">Nitaq Academy Academic Editorial</span>
              </div>
            </div>
            <div className="meta-divider"></div>
            <div className="meta-item">
              <Calendar size={18} className="meta-icon" />
              <div className="meta-text">
                <span className="meta-label">Updated</span>
                <span className="meta-value">30 December 2026</span>
              </div>
            </div>
            <div className="meta-divider"></div>
            <div className="meta-item">
              <Clock size={18} className="meta-icon" />
              <div className="meta-text">
                <span className="meta-label">Reading Time</span>
                <span className="meta-value">8 min read</span>
              </div>
            </div>
            <div className="meta-divider"></div>
            <div className="meta-item">
              <ShieldCheck size={18} className="meta-icon" />
              <div className="meta-text">
                <span className="meta-label">Verified</span>
                <span className="meta-value">College Board sources</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="article-featured-img" style={{ maxWidth: '940px', margin: '0 auto 40px' }}>
          <img
            src="/images/sat_v2.webp"
            alt="Digital SAT Dates and Test Centers in UAE - Nitaq Academy"
          />
        </div>

        <div className="sat-guide-content">
          {/* Urgent Alert Banner */}
          <div className="sat-alert-box">
            <AlertCircle size={24} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h3 className="sat-alert-title">Check March, May and June test center availability</h3>
              <p className="sat-alert-desc">
                Choose United Arab Emirates when registering through College Board and check available seats for your preferred date. Register early, as availability can change. Nitaq Academy is a preparation provider, not the exam registration authority.
              </p>
            </div>
          </div>

          {/* Test Dates Schedule Table */}
          <h2>
            <Calendar size={24} color="#166534" />
            Official Digital SAT Dates Schedule for UAE Students
          </h2>
          <p>
            Source: <a href="https://satsuite.collegeboard.org/sat/dates-deadlines" target="_blank" rel="noopener noreferrer">College Board SAT dates and deadlines</a>. Deadlines are at 11:59 p.m. US Eastern Time. Students requesting a loan device should register and request it at least 30 days before the test. Check <a href="https://satsuite.collegeboard.org/scores/score-release-dates" target="_blank" rel="noopener noreferrer">score release dates</a> and <a href="https://bluebook.collegeboard.org/" target="_blank" rel="noopener noreferrer">Bluebook</a> requirements.
          </p>

          <div className="sat-table-wrap">
            <table className="sat-table">
              <thead>
                <tr>
                  <th>Test Date</th>
                  <th>Registration Deadline</th>
                  <th>Late Registration</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {testDates.map((item, idx) => (
                  <tr key={idx} className={item.status === 'High Demand' ? 'highlight-row' : ''}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#0f172a' }}>{item.testDate}</div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '4px' }}>{item.notes}</div>
                    </td>
                    <td><strong>{item.regDeadline}</strong></td>
                    <td style={{ color: '#64748b' }}>{item.lateDeadline}</td>
                    <td>
                      <span className={`sat-badge ${item.badgeClass}`}>
                        {item.badgeText}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Fees in AED & USD */}
          <h2>
            <DollarSign size={24} color="#166534" />
            Digital SAT Registration Fees in UAE (AED & USD)
          </h2>
          <p>
            These <a href="https://satsuite.collegeboard.org/sat/registration/international-testing/fees" target="_blank" rel="noopener noreferrer">College Board international fees</a> apply through June 2027. AED conversions are approximate; confirm your actual charge at checkout.
          </p>

          <div className="sat-cards-grid">
            {feeTable.map((f, i) => (
              <div key={i} className="sat-card">
                <div className="sat-card-tag">{f.item}</div>
                <div className="sat-card-val">{f.costAed}</div>
                <p className="sat-card-desc">{f.details}</p>
              </div>
            ))}
          </div>

          {/* Timeline Planning for Grade 11 & 12 */}
          <h2>
            <Laptop size={24} color="#166534" />
            How UAE Students Should Plan Their Testing Timeline
          </h2>
          
          <div className="sat-step-item">
            <div className="sat-step-num">1</div>
            <div>
              <h3 className="sat-step-title">Grade 11 (Junior Year) Students: The 2-Test Strategy</h3>
              <p className="sat-step-desc">
                Consider your first SAT in <strong>March or May 2027</strong> if your practice scores and school schedule support it. Allow time for targeted preparation and a possible retake before university applications.
              </p>
            </div>
          </div>

          <div className="sat-step-item">
            <div className="sat-step-num">2</div>
            <div>
              <h3 className="sat-step-title">Grade 12 (Senior Year) Students: University Deadlines</h3>
              <p className="sat-step-desc">
                Check each university’s application and score submission deadlines before booking a test. Use the expected score release dates above and allow time to send your scores. A spring test may be too late for some admission deadlines.
              </p>
            </div>
          </div>

          {/* Diagnostic Assessment CTA Card */}
          <div className="sat-cta-banner">
            <div>
              <div className="sat-cta-eyebrow">
                <Award size={15} /> Know Your Score Before Booking
              </div>
              <h3 className="sat-cta-title">Take the Free 24-Question SAT Diagnostic</h3>
              <p className="sat-cta-desc">
                Measure your baseline score across Reading & Writing and Math before paying the registration fee. Receive an instant diagnostic score breakdown with personalized preparation recommendations.
              </p>
            </div>
            <Link to="/sat/diagnostic" className="sat-cta-btn-primary">
              Take Free Diagnostic <ArrowRight size={16} />
            </Link>
          </div>

          {/* Frequently Asked Questions */}
          <h2>
            <HelpCircle size={24} color="#166534" />
            Frequently Asked Questions: SAT Dates UAE
          </h2>

          <div className="sat-faq-wrap">
            {faqs.map((faq, idx) => (
              <div key={idx} className="sat-faq-item">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="sat-faq-btn"
                >
                  <span>{faq.q}</span>
                  <span className="sat-faq-icon">{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && (
                  <div className="sat-faq-body">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Related Navigation Links */}
          <div className="sat-guide-footer-links">
            <Link to="/article/how-to-register-for-sat-exam-uae-guide">
              ← How to Register for SAT in UAE
            </Link>
            <Link to="/sat-preparation-sharjah">
              Explore Nitaq SAT Course in Sharjah →
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
};

export default SatDatesUaeGuide;
