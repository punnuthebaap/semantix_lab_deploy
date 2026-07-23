import caseStudiesImage from '../../assets/case-studies-outcomes.svg';

export function CaseStudiesSection() {
  return (
    <section className="section" id="case-studies">
      <div className="container content-with-illustration">
        <div>
          <h2>Case Studies</h2>

          <p>
            <strong>Intelligence That Delivers Measurable Outcomes</strong>
          </p>
          <p>
            Organizations today face increasing complexity-fragmented information,
            manual processes, regulatory pressures, and rising expectations for faster
            decisions. SemantixAI helps governments, enterprises, and institutions
            transform these challenges into measurable outcomes through AI-powered
            intelligence, automation, and decision support.
          </p>

          <p><strong>Government Digital Transformation</strong></p>
          <p><strong>Modernizing Public Service Delivery</strong></p>
          <p>
            <strong>Challenge:</strong> Manual records, fragmented systems, and slow approvals limited
            operational efficiency.
          </p>
          <p>
            <strong>Solution:</strong> AI-powered Document Intelligence, Workflow Automation, and
            Governance Analytics.
          </p>
          <p>
            <strong>Impact:</strong> Faster document processing and approvals, improved citizen service
            delivery, greater transparency and accountability, and reduced administrative
            burden.
          </p>

          <p><strong>Enterprise Knowledge Intelligence</strong></p>
          <p><strong>Turning Knowledge into Competitive Advantage</strong></p>
          <p>
            <strong>Challenge:</strong> Critical information was scattered across documents, policies, and
            internal systems.
          </p>
          <p>
            <strong>Solution:</strong> Secure multilingual AI assistant powered by enterprise knowledge
            intelligence.
          </p>
          <p>
            <strong>Impact:</strong> Instant access to trusted information, higher workforce productivity,
            faster decision-making, and improved operational efficiency.
          </p>

          <p><strong>Financial Compliance &amp; Risk Intelligence</strong></p>
          <p><strong>Strengthening Governance and Regulatory Readiness</strong></p>
          <p>
            <strong>Challenge:</strong> Complex compliance requirements and growing regulatory
            obligations.
          </p>
          <p>
            <strong>Solution:</strong> AI-driven compliance monitoring and risk intelligence platform.
          </p>
          <p>
            <strong>Impact:</strong> Enhanced compliance visibility, faster regulatory assessments, reduced
            operational risk, and improved audit preparedness.
          </p>

          <p><strong>Citizen Engagement &amp; Multilingual AI</strong></p>
          <p><strong>Inclusive Digital Services at Scale</strong></p>
          <p>
            <strong>Challenge:</strong> Delivering accessible services across diverse languages and
            communities.
          </p>
          <p>
            <strong>Solution:</strong> Multilingual conversational AI supporting voice and text interactions.
          </p>
          <p>
            <strong>Impact:</strong> Improved citizen engagement, faster query resolution, expanded digital
            accessibility, and reduced support workloads.
          </p>

          <p><strong>Intelligent Document Processing</strong></p>
          <p><strong>Unlocking Value from Unstructured Data</strong></p>
          <p>
            <strong>Challenge:</strong> High-volume manual processing of forms, records, and documents.
          </p>
          <p>
            <strong>Solution:</strong> AI-powered OCR and intelligent document processing.
          </p>
          <p>
            <strong>Impact:</strong> Reduced manual effort, faster processing cycles, improved accuracy,
            and enhanced scalability.
          </p>

          <p><strong>Operational Intelligence &amp; Decision Support</strong></p>
          <p><strong>Transforming Data into Actionable Insight</strong></p>
          <p>
            <strong>Challenge:</strong> Limited visibility across operations and performance metrics.
          </p>
          <p>
            <strong>Solution:</strong> Executive dashboards powered by AI analytics and predictive
            intelligence.
          </p>
          <p>
            <strong>Impact:</strong> Real-time operational visibility, faster strategic decisions, improved
            resource allocation, and stronger organizational resilience.
          </p>

          <p><strong>Impact Across Sectors</strong></p>
          <p>
            Government &amp; Public Sector - Banking &amp; Financial Services - Insurance -
            Healthcare - Education - Enterprises - Smart Cities - Digital Governance
          </p>

          <p><strong>Building the Intelligence Layer for the Future</strong></p>
          <p>
            SemantixAI enables organizations to move beyond digitization toward
            intelligent operations-where knowledge is accessible, workflows are
            automated, decisions are data-driven, and innovation scales with confidence.
          </p>
          <p>
            <strong>
              Empowering Smarter Decisions. Enabling Better Governance. Accelerating Digital Transformation.
            </strong>
          </p>
        </div>

        <div className="section-illustration-wrap">
          <img
            src={caseStudiesImage}
            alt="Case studies outcomes and AI transformation illustration"
            className="section-illustration"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
