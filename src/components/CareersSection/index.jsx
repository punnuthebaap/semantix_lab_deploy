import careersImage from '../../assets/careers-ai-impact.svg';

export function CareersSection() {
    return (
        <section className="section" id="careers">
            <div className="container content-with-illustration">
                <div>
                    <h2>Careers at SemantixAI</h2>

                    <p>
                        <strong>Build the Future of AI. Create Real-World Impact.</strong>
                    </p>
                    <p>
                        At SemantixAI, we&apos;re building next-generation AI solutions that empower
                        governments, enterprises, financial institutions, and public-sector organizations.
                        From Multilingual AI and Document Intelligence to Conversational AI and
                        Workflow Automation, our work helps organizations transform data into
                        intelligence and decisions into action.
                    </p>

                    <p>
                        <strong>Why Join SemantixAI?</strong>
                    </p>
                    <ul>
                        <li>Work on cutting-edge AI and emerging technologies</li>
                        <li>Solve complex real-world challenges at scale</li>
                        <li>Collaborate with talented engineers, researchers, and innovators</li>
                        <li>Build products that create measurable impact across industries</li>
                        <li>Accelerate your career in a fast-growing AI company</li>
                    </ul>

                    <p>
                        <strong>Opportunities</strong>
                    </p>
                    <p>We are always looking for passionate professionals across:</p>
                    <ul>
                        <li>Artificial Intelligence &amp; Machine Learning</li>
                        <li>Computer Vision &amp; Document AI</li>
                        <li>Software Engineering, Product Development, Data Science &amp; Analytics</li>
                        <li>Sales, Marketing &amp; Customer Success</li>
                    </ul>

                    <p>
                        <strong>Our Culture</strong>
                    </p>
                    <p>
                        At SemantixAI, we believe innovation thrives in an environment of curiosity,
                        collaboration, ownership, and excellence. We encourage bold ideas, continuous
                        learning, and a shared commitment to building technology that makes a
                        difference.
                    </p>

                    <p>
                        <strong>Join Our Mission</strong>
                    </p>
                    <p>
                        <strong>
                            At SemantixAI, we are building the next generation of intelligent
                            technologies that help governments, enterprises, and institutions operate
                            more efficiently, make smarter decisions, and deliver better outcomes. Our
                            mission is to create AI solutions that bridge language barriers, unlock
                            organizational knowledge, automate complex processes, and transform data
                            into actionable intelligence.
                        </strong>
                    </p>
                    <p>
                        <strong>
                            We are looking for passionate innovators, engineers, researchers, and
                            problem-solvers who want to work on meaningful challenges and contribute
                            to technology that creates real-world impact. If you are driven by innovation,
                            continuous learning, and the opportunity to shape the future of AI,
                            SemantixAI offers a platform to grow, lead, and make a difference.
                        </strong>
                    </p>
                    <p>
                        <strong>
                            Join us in building the intelligence infrastructure of tomorrow - and help
                            define the future of AI-powered transformation.
                        </strong>
                    </p>
                    <p>
                        <strong>Your future starts at SemantixAI.</strong>
                    </p>
                </div>
                <div className="section-illustration-wrap">
                    <img
                        src={careersImage}
                        alt="Careers at SemantixAI opportunities and impact illustration"
                        className="section-illustration"
                        loading="lazy"
                        decoding="async"
                    />
                </div>
            </div>
        </section>
    );
}
