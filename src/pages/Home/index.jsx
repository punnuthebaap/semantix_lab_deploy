import {
  Navbar,
  Hero,
  TrustStrip,
  Intro,
  CapabilitySection,
  IndustrySection,
  WhySection,
  AboutSection,
  CTA,
  Footer,
  DemoModal,
} from '../../components/index.js';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock.js';

export function Home({
  onSectionNav,
  onCareerNav,
  onOpenDemoModal,
  onLogout,
  isDemoModalOpen,
  demoRequestType,
  demoForm,
  isSubmitAttempted,
  isFormValid,
  handleCloseDemoModal,
  handleDemoInputChange,
  handleDemoSubmit,
}) {
  useBodyScrollLock(isDemoModalOpen);

  return (
    <div className="app">
      <Navbar
        onSectionNav={onSectionNav}
        onCareerNav={onCareerNav}
        onOpenDemoModal={onOpenDemoModal}
        onLogout={onLogout}
      />

      <Hero
        onOpenDemoModal={onOpenDemoModal}
        onSectionNav={onSectionNav}
      />

      <TrustStrip />

      <Intro />

      <CapabilitySection />

      <IndustrySection />

      <WhySection />

      <AboutSection />

      <CTA onOpenDemoModal={onOpenDemoModal} />

      <Footer
        onSectionNav={onSectionNav}
        onCareerNav={onCareerNav}
      />

      <DemoModal
        isOpen={isDemoModalOpen}
        requestType={demoRequestType}
        demoForm={demoForm}
        isSubmitAttempted={isSubmitAttempted}
        isFormValid={isFormValid}
        onClose={handleCloseDemoModal}
        onInputChange={handleDemoInputChange}
        onSubmit={handleDemoSubmit}
      />
    </div>
  );
}
