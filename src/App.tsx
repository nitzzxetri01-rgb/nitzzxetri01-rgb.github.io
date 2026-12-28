import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem, ServiceId } from './data/portfolioData';
import { TopMicroBar } from './components/sections/TopMicroBar';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProcessAndWork } from './components/sections/ProcessAndWork';
import { AboutAndTools } from './components/sections/AboutAndTools';
import { FooterSection } from './components/sections/FooterSection';
import { ProjectModal } from './components/modals/ProjectModal';
import { ContactModal } from './components/modals/ContactModal';
import { ScrollProgressBar } from './components/common/ScrollProgressBar';
import { AmbientCursorGlow } from './components/common/AmbientCursorGlow';
import { DisciplineMarquee } from './components/common/DisciplineMarquee';

export function App(): React.ReactElement {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('web');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [inquiryService, setInquiryService] = useState<string>('');

  const handleOrbitSelectService = (serviceId: ServiceId) => {
    setActiveServiceId(serviceId);
    setIsDrawerOpen(true);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenContact = (serviceTitle = '') => {
    setInquiryService(serviceTitle);
    setIsContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle matte editorial film-grain overlay */}
      <div className="film-grain-overlay" aria-hidden="true" />
      <ScrollProgressBar />
      <AmbientCursorGlow />

      <div className="min-h-screen overflow-x-clip bg-[#0B090A] px-0 sm:px-3 md:px-5 lg:px-7">
        {/* Framed Editorial Poster Shell */}
        <div className="relative z-20 mx-auto max-w-[1440px] overflow-x-clip border-x border-white/[0.08] bg-[#0B090A]/90">
          <TopMicroBar />

          <main>
            <HeroSection
              activeServiceId={activeServiceId}
              onSelectService={handleOrbitSelectService}
            />
            <DisciplineMarquee />
            <ServicesSection
              activeServiceId={activeServiceId}
              isDrawerOpen={isDrawerOpen}
              onChangeService={setActiveServiceId}
              onToggleDrawer={setIsDrawerOpen}
              onInquireService={handleOpenContact}
            />
            <ProcessAndWork onSelectProject={setSelectedProject} />
            <AboutAndTools />
          </main>

          <FooterSection onOpenContact={() => handleOpenContact()} />
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal
        isOpen={isContactOpen}
        initialService={inquiryService}
        onClose={() => setIsContactOpen(false)}
      />
    </MotionConfig>
  );
}

export default App;
