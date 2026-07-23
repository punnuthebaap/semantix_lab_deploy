import founderVisionAiImage from '../../assets/founder-vision-ai.svg';

export function FounderVisionSection() {
  return (
    <section className="section" id="founder-vision">
      <div className="container content-with-illustration">
        <div>
          <h2>Founder Vision</h2>
          <p>
            <strong>
              At SemantixAI, we envision a future where intelligence transcends
              language barriers and technology empowers every organization to achieve
              more. Our mission is to build world-class multilingual AI solutions that
              transform governance, public services, financial institutions, and
              enterprises through intelligent automation, seamless communication, and
              data-driven decision-making.
            </strong>
          </p>
          <p>
            <strong>
              By advancing scalable AI adoption in Speech AI, Conversational AI, and
              Workflow Automation, we are building the digital infrastructure of
              tomorrow- one that is inclusive, scalable, and universally accessible.
            </strong>
          </p>
          <p>
            <strong>
              Our goal is not only to innovate with AI, but to fundamentally redefine how
              organizations connect, operate, and deliver impact at scale - setting new
              global benchmarks for trust, efficiency, and digital excellence.
            </strong>
          </p>
        </div>
        <div className="section-illustration-wrap">
          <img
            src={founderVisionAiImage}
            alt="Founder vision themed AI transformation illustration"
            className="section-illustration"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
