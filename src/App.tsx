import { useCallback, useEffect, useRef, useState } from 'react';
import CursorFollower from './components/CursorFollower';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import RibbonSection from './components/RibbonSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import PageIntro from './components/PageIntro';
import LyrixProjectPage from './components/LyrixProjectPage';
import AdminPage from './components/AdminPage';
import {
  loadProjects,
  resetProjects,
  saveProjects,
  type ShowcaseProject,
} from './data/projects';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';
import type { ProjectItem } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [projects, setProjects] = useState<ShowcaseProject[]>(() => loadProjects());
  const [currentPage, setCurrentPage] = useState<'home' | 'lyrix' | 'admin'>(() => {
    if (window.location.hash === '#/lyrix') return 'lyrix';
    if (window.location.hash === '#/admin') return 'admin';
    return 'home';
  });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/lyrix') {
        setCurrentPage('lyrix');
        window.scrollTo(0, 0);
      } else if (window.location.hash === '#/admin') {
        setCurrentPage('admin');
        window.scrollTo(0, 0);
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenLyrixPage = useCallback(() => {
    window.location.hash = '#/lyrix';
    setCurrentPage('lyrix');
    window.scrollTo(0, 0);
  }, []);

  const handleOpenAdminPage = useCallback(() => {
    window.location.hash = '#/admin';
    setCurrentPage('admin');
    window.scrollTo(0, 0);
  }, []);

  const handleSaveProjects = useCallback((next: ShowcaseProject[]) => {
    setProjects(next);
    saveProjects(next);
  }, []);

  const handleResetProjects = useCallback(() => {
    setProjects(resetProjects());
  }, []);

  const handleBackToPortfolio = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname);
    setCurrentPage('home');
    setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' });
    }, 0);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  usePortfolioMotion({ rootRef, introDone });

  if (currentPage === 'lyrix') {
    return (
      <div
        ref={rootRef}
        className="relative min-h-screen font-sans text-gray-800 antialiased selection:bg-yellow-200 selection:text-black"
      >
        <LyrixProjectPage onBack={handleBackToPortfolio} />
      </div>
    );
  }

  if (currentPage === 'admin') {
    return (
      <div
        ref={rootRef}
        className="relative min-h-screen font-sans text-gray-800 antialiased selection:bg-yellow-200 selection:text-black"
      >
        <AdminPage
          projects={projects}
          onSaveProjects={handleSaveProjects}
          onResetProjects={handleResetProjects}
          onBack={handleBackToPortfolio}
        />
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen font-sans text-gray-800 antialiased selection:bg-yellow-200 selection:text-black"
    >
      {/* Short page-load intro with percentage counter */}
      {!introDone && <PageIntro onComplete={handleIntroComplete} />}

      {/* 1. Static Subtle Grid Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(226, 232, 240, 0.72) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.72) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* 2. Dynamic Global Cursor Follower Pill */}
      <CursorFollower />

      {/* 3. Main Content Container (z-10 above canvas) */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <Navigation />

        {/* Main Content Sections */}
        <main className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6 pb-8 flex-1 w-full">
          <HeroSection
            onConnectClick={() => setIsContactModalOpen(true)}
            introDone={introDone}
          />
          <RibbonSection />
          <AboutSection />
          <ProjectsSection
            projects={projects}
            onOpenProjectModal={(project) => setSelectedProject(project)}
            onOpenLyrixPage={handleOpenLyrixPage}
          />
          <SkillsSection />
          <ContactSection onOpenMessageModal={() => setIsContactModalOpen(true)} />
        </main>

        {/* Footer */}
        <Footer onOpenAdmin={handleOpenAdminPage} />
      </div>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
