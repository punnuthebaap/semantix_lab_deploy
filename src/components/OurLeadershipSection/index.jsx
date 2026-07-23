import leadershipImage from '../../assets/our-leadership-ai.svg';
import vsk from '../../assets/vsk.png';
import com from '../../assets/COM.png';

const LEADERS = [
  {
    photo: vsk,
    name: 'Vikash Chandra',
    title: 'Founder & Chief Executive Officer (CEO)',
    bio: 'An AI strategist and technology leader with 17+ years of experience in Artificial Intelligence and Machine Learning, serving clients across India and the USA. Committed to driving innovation, digital transformation, and sustainable business growth through advanced AI solutions.',
  },
  {
    photo: com,
    name: 'Rajeev Ranjan',
    title: 'Co-Founder & Chief Marketing Officer (CMO)',
    bio: 'PGDBM (International Business) | Financial Markets Leader. A distinguished financial markets professional with 15+ years of leadership experience across India’s leading stock broking and investment firms. Former President with a proven record of driving business growth, building high-value client relationships, and leading successful teams.',
  },
];

const LEADING_WITH_PURPOSE = [
  { title: 'Innovation', text: 'Building next-generation AI technologies that solve real-world challenges.' },
  { title: 'Responsibility', text: 'Developing secure, ethical, transparent, and trustworthy Artificial Intelligence.' },
  { title: 'Customer Success', text: 'Delivering measurable business value through intelligent digital transformation.' },
  { title: 'Global Excellence', text: 'Maintaining world-class standards across technology, security, and execution.' },
];

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s7-3.5 7-9.5V5l-7-3-7 3v6.5C5 17.5 12 21 12 21z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 17 9 11 13 15 21 6" />
      <polyline points="14 6 21 6 21 13" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 010 18" />
      <path d="M12 3a15 15 0 000 18" />
    </svg>
  );
}

const COMMITMENTS = [
  { icon: ShieldIcon, title: 'Responsible AI', text: 'Advancing Responsible Artificial Intelligence' },
  { icon: LockIcon, title: 'Security', text: 'Delivering Enterprise-Grade Security' },
  { icon: TrendIcon, title: 'Long-Term Value', text: 'Creating Long-Term Customer Value' },
  { icon: GlobeIcon, title: 'Inclusive Tech', text: 'Building Inclusive and Ethical Technologies' },
];

export function OurLeadershipSection() {
  return (
    <section className="section" id="our-leadership">
      <div className="container">
        <div className="content-with-illustration">
          <div>
            <p className="section-label">Our Leadership</p>
            <h2>Visionary Leadership. Responsible Innovation.</h2>
            <p className="lede">
              Our leadership team brings together expertise in Artificial Intelligence,
              Enterprise Technology, Digital Transformation, and Business Strategy.
              Leadership at SemantixAI goes beyond managing the organization - it means
              shaping the future of intelligent technology through responsible AI,
              continuous innovation, and customer-centric execution.
            </p>
          </div>
          <div className="section-illustration-wrap">
            <img
              src={leadershipImage}
              alt="SemantixAI leadership illustration"
              className="section-illustration"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="founder-quote">
          <p>
            &quot;At SemantixAI, we envision a future where Artificial Intelligence becomes a
            catalyst for human progress - enabling organizations, businesses, governments,
            and communities to innovate, collaborate, and grow without boundaries. We believe
            the true potential of AI lies not only in automating processes but in enhancing
            human capability and strengthening institutions.&quot;
          </p>
          <p className="founder-quote-attribution">- Founder, SemantixAI</p>
        </div>

        <div className="leader-grid">
          {LEADERS.map((leader) => (
            <div key={leader.name} className="leader-card">
              <img
                src={leader.photo}
                alt={leader.name}
                className="leader-photo"
                width="120"
                height="120"
                loading="lazy"
                decoding="async"
              />
              <h3>{leader.name}</h3>
              <p className="leader-title">{leader.title}</p>
              <p className="leader-bio">{leader.bio}</p>
            </div>
          ))}
        </div>

        <div className="section-head section-head-secondary">
          <p className="section-label">Leading with Purpose</p>
        </div>
        <div className="why-grid">
          {LEADING_WITH_PURPOSE.map((point) => (
            <div key={point.title} className="why-card">
              <span className="check-icon">&#10003;</span>
              <p><strong>{point.title}:</strong> {point.text}</p>
            </div>
          ))}
        </div>

        <div className="commitment-panel">
          <p className="section-label commitment-label">Our Commitment</p>
          <h2>Leading with Purpose, Delivering with Trust</h2>
          <div className="commitment-grid">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="commitment-card">
                  <div className="commitment-icon">
                    <Icon />
                  </div>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
          <p className="commitment-closing">Together, We Lead the Intelligent Future.</p>
        </div>
      </div>
    </section>
  );
}
