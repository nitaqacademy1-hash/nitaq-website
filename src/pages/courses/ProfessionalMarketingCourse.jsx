import CourseLayout from '../../components/CourseLayout';
import SEO from '../../components/SEO';
import { Link } from '../../i18n/Link';
import WhyNitaq from '../../components/WhyNitaq';

const ProfessionalMarketingCourse = () => {
    const infoData = {
        "Level": "Beginner to Professional",
        "Focus": "Marketing & Branding",
        "Duration": "Flexible",
        "Mode": "Offline (Sharjah) | Live Online",
        "Certificate": "Professional Training",
        "Market": "UAE & GCC Oriented"
    };

    return (
        <>
            <SEO />
            <CourseLayout
                title="Professional Marketing Course in Sharjah, UAE"
                subtitle="Learn Marketing, Branding & Customer Psychology from Beginner to Professional"
                infoData={infoData}
            >
                <div className="content-card">
                    <h2>Course <span className="text-gradient">Overview</span></h2>
                    <div className="overview-text">
                        <p style={{ marginBottom: '15px' }}>
                            Looking to build a strong foundation in marketing and understand how successful brands grow? 
                            Want to learn how businesses attract customers, increase demand, and turn attention into real sales?
                        </p>
                        <p style={{ marginBottom: '15px' }}>
                            Nitaq Academy presents a practical and strategic <strong>Marketing Fundamentals Course</strong> designed for beginners, entrepreneurs, content creators, and aspiring marketers who want to understand modern marketing in a professional and real-world way.
                        </p>
                        <p style={{ marginBottom: '15px' }}>Interested specifically in SEO, Google Ads, Meta Ads and campaign analytics? Explore our dedicated <Link to="/courses/professional-digital-marketing-course-sharjah-uae">digital marketing course in Sharjah</Link>. This marketing fundamentals programme focuses on strategy, customer psychology and branding.</p>
                        <ul className="styled-list">
                            <li><strong>Offline classroom training</strong> in Sharjah, UAE</li>
                            <li><strong>Live online sessions</strong> accessible from anywhere</li>
                        </ul>
                    </div>
                </div>

                <div className="content-card">
                    <h2>Think Like a <span className="text-gradient">Strategist</span></h2>
                    <div className="overview-text">
                        <p style={{ marginBottom: '15px' }}>
                            One of the Best Marketing Courses in the UAE for Beginners & Entrepreneurs. 
                            This is not a traditional theoretical marketing course. This program is designed to help you think like a real marketer and strategist by understanding:
                        </p>
                        <ul className="styled-list">
                            <li>How businesses create demand</li>
                            <li>Why customers buy</li>
                            <li>How brands position themselves in competitive markets</li>
                            <li>How marketing directly impacts sales and business growth</li>
                        </ul>
                    </div>
                </div>

                <div className="content-card">
                    <h2>What You <span className="text-gradient">Will Learn</span></h2>
                    <div className="tracks-grid">
                        <div className="feature-item" style={{ borderTop: '4px solid var(--primary-color)' }}>
                            <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>Modern Fundamentals</h3>
                            <ul className="styled-list">
                                <li>Real role of marketing in business growth</li>
                                <li>Difference between marketing, branding, and sales</li>
                                <li>How companies generate market demand</li>
                                <li>Scaling through marketing strategies</li>
                            </ul>
                        </div>
                        <div className="feature-item" style={{ borderTop: '4px solid var(--accent-color)' }}>
                            <h3 style={{ color: 'var(--accent-color)', marginBottom: '10px' }}>Customer Psychology</h3>
                            <ul className="styled-list">
                                <li>Emotional vs logical buying decisions</li>
                                <li>Analyze customer needs & pain points</li>
                                <li>The customer journey: Awareness to Purchase</li>
                                <li>Stronger customer-brand connections</li>
                            </ul>
                        </div>
                        <div className="feature-item" style={{ borderTop: '4px solid #10b981' }}>
                            <h3 style={{ color: '#10b981', marginBottom: '10px' }}>Market Research</h3>
                            <ul className="styled-list">
                                <li>Identify profitable markets</li>
                                <li>Analyze competitors professionally</li>
                                <li>Discover market gaps and opportunities</li>
                                <li>Understand market trends and positioning</li>
                            </ul>
                        </div>
                        <div className="feature-item" style={{ borderTop: '4px solid #f59e0b' }}>
                            <h3 style={{ color: '#f59e0b', marginBottom: '10px' }}>Branding & Offers</h3>
                            <ul className="styled-list">
                                <li>Build a strong brand identity</li>
                                <li>Strategic brand positioning</li>
                                <li>Create irresistible offers</li>
                                <li>Psychological pricing strategies</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <h2>Practical <span className="text-gradient">Training Included</span></h2>
                    <div className="overview-text">
                        <p style={{ marginBottom: '15px' }}>During the course, every participant will work on real practical applications including:</p>
                        <ul className="styled-list">
                            <li>Creating a complete target audience profile</li>
                            <li>Conducting real competitor analysis</li>
                            <li>Building a brand positioning strategy</li>
                            <li>Designing a complete offer for a product or service</li>
                            <li>Applying marketing concepts to real business scenarios</li>
                        </ul>
                    </div>
                </div>

                <div className="outcomes-grid">
                    <div className="content-card" style={{ marginBottom: 0 }}>
                        <h3 style={{ fontSize: '1.4rem' }}>Why Choose This Course?</h3>
                        <ul className="styled-list">
                            <li><strong>Practical Learning:</strong> Focus on implementation, not just theory.</li>
                            <li><strong>UAE/GCC Oriented:</strong> Aligned with the modern local business environment.</li>
                            <li><strong>Beginner Friendly:</strong> No prior experience required.</li>
                            <li><strong>Flexible Modes:</strong> Attend in person in Sharjah or join online.</li>
                        </ul>
                    </div>
                    <div className="content-card" style={{ marginBottom: 0 }}>
                        <h3 style={{ fontSize: '1.4rem' }}>Who Should Attend?</h3>
                        <ul className="styled-list">
                            <li>Marketing beginners</li>
                            <li>Entrepreneurs & startup owners</li>
                            <li>Business owners</li>
                            <li>Content creators & freelancers</li>
                            <li>Sales and marketing professionals</li>
                        </ul>
                    </div>
                </div>

                <div className="content-card">
                    <h2>What You Will <span className="text-gradient">Achieve</span></h2>
                    <ul className="styled-list">
                        <li>Understand markets and customer behavior professionally</li>
                        <li>Build stronger marketing strategies</li>
                        <li>Analyze competitors effectively</li>
                        <li>Improve how you present products and services</li>
                        <li>Think strategically like a professional marketer</li>
                    </ul>
                </div>

                <div className="content-card" style={{ background: 'var(--primary-color-light)', border: 'none' }}>
                    <h3 style={{ color: 'var(--primary-color)' }}>Reserve Your Seat Today</h3>
                    <p style={{ marginBottom: '20px' }}>Start your journey in marketing, branding, and strategic thinking with Nitaq Academy. Limited seats available for offline classroom sessions in Sharjah.</p>
                </div>

                <WhyNitaq />
            </CourseLayout>
        </>
    );
};

export default ProfessionalMarketingCourse;
