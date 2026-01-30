
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutPage } from './components/AboutPage';
import { ProjectsPage } from './components/ProjectsPage';
import { JournalPage } from './components/JournalPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { Footer } from './components/Footer';
import { MouseTrail } from './components/MouseTrail';
import { Project, projects } from './data/projects';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<'home' | 'about' | 'projects' | 'journal' | 'project-detail'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleViewCaseStudy = (project: Project) => {
    setSelectedProject(project);
    setActivePage('project-detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Hero onNavigate={setActivePage} onContactClick={() => setIsContactOpen(true)} />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage onViewCaseStudy={handleViewCaseStudy} />;
      case 'journal':
        return <JournalPage />;
      case 'project-detail':
        if (!selectedProject) return <ProjectsPage onViewCaseStudy={handleViewCaseStudy} />;
        
        const currentIndex = projects.findIndex(p => p.slug === selectedProject.slug);
        const nextProject = projects[(currentIndex + 1) % projects.length];
        
        return (
          <ProjectDetailPage 
            project={selectedProject} 
            nextProject={nextProject}
            onBack={() => setActivePage('projects')} 
            onNextProject={handleViewCaseStudy}
          />
        );
      default:
        return <Hero onNavigate={setActivePage} onContactClick={() => setIsContactOpen(true)} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-primary selection:text-white transition-colors duration-300 dark:bg-[#0e0e1b] dark:text-white">
      {/* Interactive Mouse Trail */}
      <MouseTrail />

      {/* Background Layer - Enhanced grid dot visibility for Light Mode */}
      <div className="fixed inset-0 grid-pattern opacity-100 pointer-events-none z-0"></div>
      
      {/* Background Glows */}
      <div className="fixed top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -z-10"></div>
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header 
          activePage={activePage === 'project-detail' ? 'projects' : activePage} 
          onNavigate={(page) => {
            setActivePage(page);
            setSelectedProject(null);
          }} 
          isContactOpen={isContactOpen}
          setIsContactOpen={setIsContactOpen}
        />
        <main className="flex-1 flex items-center justify-center py-12">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;