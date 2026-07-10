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
import { useDemoModal } from '../../hooks/index.js';

export function Home({
  onSectionNav,
  onCareerNav,
  onLogout,
}) {
  const {
    isDemoModalOpen,
    demoRequestType,
    isSubmitAttempted,
    demoForm,
    isFormValid,
    handleOpenDemoModal,
    handleCloseDemoModal,
    handleDemoInputChange,
    handleDemoSubmit,
  } = useDemoModal();

  useBodyScrollLock(isDemoModalOpen);

  return (
    <div className="app">
      <Navbar
        onSectionNav={onSectionNav}
        onCareerNav={onCareerNav}
        onOpenDemoModal={handleOpenDemoModal}
        onLogout={onLogout}
      />

      <Hero
        onOpenDemoModal={handleOpenDemoModal}
        onSectionNav={onSectionNav}
      />

      <TrustStrip />

      <Intro />

      <CapabilitySection />

      <IndustrySection />

      <WhySection />

      <AboutSection />

      <CTA onOpenDemoModal={handleOpenDemoModal} />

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
