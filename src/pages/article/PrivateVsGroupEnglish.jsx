import React from 'react';
import { Link } from '../../i18n/Link';
import SEO from '../../components/SEO';
import { Calendar, User, Clock, ChevronRight, MessageCircle, Star } from 'lucide-react';

const title = "Private or Group English Classes in Sharjah: Which Should You Choose?";
const description = "Compare private and group spoken English classes in Sharjah. Learn which format fits your level, work schedule and speaking goals, and enquire about Nitaq Academy.";
const faqs = [
  {
    "question": "Are private English classes better than group classes?",
    "answer": "Neither is automatically better. Private classes can focus on your specific needs and pace, while group classes offer opportunities to practise with other learners. Consider your starting level, goals and preferred schedule."
  },
  {
    "question": "Can beginners join group English classes in Sharjah?",
    "answer": "Yes, a beginner-level group can be suitable when the lessons match your current level. Ask admissions about the appropriate group and availability."
  },
  {
    "question": "How many hours are included in Nitaq Academy’s spoken English plan?",
    "answer": "The regular monthly spoken English plan includes 12 training hours. Ask admissions to confirm the current group or private schedule for your preferred format."
  },
  {
    "question": "Can I study English to prepare for job interviews?",
    "answer": "Yes. Nitaq Academy’s spoken English course includes practice for interviews, workplace communication and everyday conversations. Discuss your specific goal when enquiring."
  },
  {
    "question": "How much do private and group spoken English classes cost?",
    "answer": "Contact Nitaq Academy admissions for current fees, batch availability and training options. Fees are not listed publicly."
  }
];
const sections = [
  [
    "When private English lessons make sense",
    "One-to-one classes can be useful if you have a particular goal or feel uncomfortable speaking in front of others. For example, a job seeker can practise answering interview questions, a customer-facing professional can rehearse service conversations, and a beginner can spend more time on pronunciation and basic sentence structure.",
    "Ask how the teacher will identify your starting level, provide feedback and track progress. Private lessons are not a shortcut to fluency: you still need consistent practice between sessions."
  ],
  [
    "When group English lessons make sense",
    "Group classes are a good option if you want to practise conversation with different people. Listening to other learners, taking turns in discussions and role-playing everyday situations can help you become more comfortable using English in real life.",
    "Choose a group suited to your level. Ask how much time each learner gets to speak, whether feedback is given individually and how missed sessions are handled. A group may not always be suitable if you need a highly specific schedule or extensive individual support."
  ],
  [
    "Four questions to ask before you enrol",
    "First, what do you want to do in English that is difficult today? Second, when can you realistically attend lessons? Third, do you prefer individual feedback or practising with other learners? Finally, how will you measure whether you are improving?",
    "Be specific. Instead of saying “I want fluent English”, choose a practical goal such as introducing yourself in an interview, explaining a work problem, making a phone call or holding a five-minute conversation. Share your goal with admissions so the team can discuss an appropriate learning format."
  ],
  [
    "What a useful monthly learning plan looks like",
    "Nitaq Academy’s regular spoken English plan includes 12 training hours per month. Confirm the exact class timetable and availability when enquiring. In addition to lessons, try short daily practice: prepare a few sentences about your day, say them aloud and notice where you hesitate. At the end of each week, repeat a similar conversation to see what has become easier.",
    "Progress depends on your starting level, attendance and practice; no fixed number of classes guarantees fluency. An appropriate course should help you build increasingly practical communication skills rather than simply memorise vocabulary."
  ]
];
const comparison = [
  [
    "Private / one-to-one",
    "Individual attention, focused feedback and a targeted learning plan.",
    "Learners with specific goals or a need for individual support."
  ],
  [
    "Group classes",
    "Conversation with other learners, shared activities and practice taking turns.",
    "Learners who want social practice and a shared routine."
  ]
];
export default function PrivateVsGroupEnglish() {
  return (
    <main className="article-details-page">
      <SEO title={title + ' | Nitaq Academy'} description={description} faqSchema={faqs} />
      <div className="breadcrumb-wrapper"><div className="container"><nav className="article-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14}/><Link to="/articles">Articles</Link><ChevronRight size={14}/><span>Private vs group English classes</span></nav></div></div>
      <article className="article-container section-padding">
        <div className="container">
          <div className="article-header text-center">
            <span className="article-category-badge">Language Training</span>
            <h1 className="article-main-title" style={{fontSize:'clamp(2rem,4vw,3.2rem)',lineHeight:1.15}}>{title}</h1>
            <div className="article-meta justify-center"><div className="meta-item"><User size={16}/><span>Nitaq Academy Editorial</span></div><div className="meta-divider"/><div className="meta-item"><Calendar size={16}/><span>January 4, 2027</span></div><div className="meta-divider"/><div className="meta-item"><Clock size={16}/><span>4 Min Read</span></div></div>
          </div>
          <div className="article-featured-img premium-shadow"><img src="/images/course_english_spoken.webp" alt="Spoken English learning materials and conversation practice"/></div>
          <div className="article-content-wrapper">
            <div className="article-main-content">
              <p className="lead-text">If you are choosing spoken English classes in Sharjah, private lessons are often a good fit for specific goals and individual feedback, while group lessons offer more opportunities to practise with other learners. The right choice depends on your starting level, learning preferences and schedule — not just the course format.</p>
              <p>At Nitaq Academy in Al Majaz 3, both group and one-to-one spoken English formats are available. Our <Link to="/spoken-english">spoken English course in Sharjah</Link> focuses on everyday conversation, pronunciation, listening and professional communication.</p>
              <h2>Private vs group English classes at a glance</h2>
              <div style={{display:'grid',gap:'12px',margin:'20px 0 28px'}}>{comparison.map(([format,benefit,fit])=><section key={format} style={{border:'1px solid #dce6dd',borderRadius:'12px',padding:'16px',background:'#f7faf7'}}><h3 style={{margin:'0 0 8px'}}>{format}</h3><p><strong>Benefits:</strong> {benefit}</p><p style={{margin:0}}><strong>May suit:</strong> {fit}</p></section>)}</div>
              {sections.map(([heading,first,second])=><section key={heading}><h2>{heading}</h2><p>{first}</p><p>{second}</p></section>)}
              <h2>Spoken English or IELTS preparation?</h2>
              <p>If your goal is speaking more confidently at work or in daily life, a general spoken English course may be a better starting point. If you need a formal IELTS result for university, work or migration, consider dedicated <Link to="/ielts-course">IELTS preparation</Link> instead. For practical career communication ideas, read our <Link to="/article/improve-english-better-jobs">English for career opportunities guide</Link>.</p>
              <section style={{background:'#edf5ee',padding:'24px',borderRadius:'16px',margin:'32px 0'}}>
                <h2 style={{marginTop:0}}>Find your spoken English class in Sharjah</h2>
                <p>Tell Nitaq Academy admissions your current English level, goal and preferred timing. We can discuss available group and private classes, training hours and fees. Visit Abu Khamseen Tower, Office F103, Floor F1, Al Majaz 3, Sharjah. The centre is open daily from 9 AM to 8 PM.</p>
                <div style={{display:'flex',flexWrap:'wrap',gap:'12px'}}><Link className="btn btn-primary" to="/contact">Enquire about English classes</Link><a className="btn btn-outline" href="https://wa.me/971527569908?text=Hi%20Nitaq%20Academy%2C%20I%20would%20like%20to%20compare%20private%20and%20group%20English%20classes" target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/> WhatsApp</a></div>
              </section>
              <h2>Frequently asked questions</h2>
              {faqs.map(({question,answer})=><section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
            </div>
            <aside className="article-sidebar"><div className="sidebar-course-widget"><Star className="widget-icon"/><h4>Spoken English</h4><p>Compare learning formats and discuss your English speaking goals with admissions.</p><Link to="/spoken-english" className="btn btn-primary btn-sm w-full">View Course</Link></div><div className="sidebar-course-widget"><h4>Explore language courses</h4><p>Find the right language training for your goals.</p><Link to="/language-trainings" className="btn btn-primary btn-sm w-full">View Courses</Link></div></aside>
          </div>
        </div>
      </article>
    </main>
  );
}
