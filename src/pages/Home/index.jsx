import {
  Navbar,
  Hero,
  AboutUsSection,
  ServiceSolutionsCaseStudiesSection,
  OurLeadershipSection,
  ContactsUsSection,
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
    isSubmitting,
    submitError,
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
        onSectionNav={onSectionNav}
      />

      <AboutUsSection />
      <ServiceSolutionsCaseStudiesSection />
      <OurLeadershipSection />
      <ContactsUsSection />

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
        isSubmitting={isSubmitting}
        submitError={submitError}
        onClose={handleCloseDemoModal}
        onInputChange={handleDemoInputChange}
        onSubmit={handleDemoSubmit}
      />
    </div>
  );
}
