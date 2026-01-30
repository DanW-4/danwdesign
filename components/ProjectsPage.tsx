import React, { useState, useEffect } from 'react';
import { projects, Project } from '../data/projects';

interface ProjectsPageProps {
  onViewCaseStudy: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onViewCaseStudy }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.slug === selectedProject.slug);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % projects.length;
    } else {
      nextIndex = (currentIndex - 1 + projects.length) % projects.length;
    }
    setSelectedProject(projects[nextIndex]);
    
    // Smooth scroll modal content to top on navigation
    const modalContent = document.getElementById('modal-scroll-container');
    if (modalContent) {
      modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 lg:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-16 space-y-4">
        <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Portfolio</p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-[#0e0e1b] dark:text-white uppercase">
          SELECTED <span className="text-primary">WORKS</span>
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        {projects.map((project, idx) => (
          <div 
            key={idx} 
            className="group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            {/* Project Card Container */}
            <div className={`relative aspect-[16/10] rounded-[2rem] overflow-hidden ${project.color} mb-8 transition-all duration-500`}>
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-[1500ms] cubic-bezier(0.4, 0, 0.2, 1) group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-[#0e0e1b]/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="size-20 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/30 shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500 delay-75">
                    <span className="material-symbols-outlined text-white text-3xl font-light">visibility</span>
                  </div>
                  <span className="text-[10px] font-black text-white tracking-[0.4em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                    Quick View
                  </span>
                </div>
              </div>

              <div className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {project.category}
              </div>
            </div>
            
            <div className="flex justify-between items-end px-2 transform transition-transform duration-500 group-hover:-translate-y-2">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em]">{project.category}</p>
                  <span className="size-1 rounded-full bg-primary/20"></span>
                  <p className="text-[10px] font-bold text-[#0e0e1b]/30 dark:text-white/30 tracking-widest">{project.year}</p>
                </div>
                <h3 className="text-4xl lg:text-5xl font-black tracking-tighter text-[#0e0e1b] dark:text-white leading-tight">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-2 mb-1">
                <div className="size-10 rounded-full border border-[#0e0e1b]/10 dark:border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <span className="material-symbols-outlined text-xl group-hover:text-white transition-colors">north_east</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Quick Details Modal */}
      <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 ${selectedProject ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-[#0e0e1b]/80 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${selectedProject ? 'opacity-100 backdrop-blur-xl' : 'opacity-0 backdrop-blur-none'}`}
          onClick={() => setSelectedProject(null)}
        ></div>

        {/* Modal Container */}
        <div className={`relative w-full max-w-6xl bg-white dark:bg-[#1a1a2e] rounded-[3rem] shadow-2xl overflow-hidden transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) h-[90vh] flex flex-col ${selectedProject ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-12 opacity-0'}`}>
          
          {/* Top Close Button (Fixed) */}
          <button 
            onClick={() => setSelectedProject(null)}
            className="absolute top-8 right-8 z-[210] size-12 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/20 flex items-center justify-center text-[#0e0e1b] dark:text-white transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary hover:rotate-90 shadow-xl active:scale-90"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {selectedProject && (
            <div id="modal-scroll-container" className="flex-1 overflow-y-auto scroll-smooth">
              <div className="grid lg:grid-cols-2 min-h-full">
                {/* Image Side - Sticky on large screens */}
                <div className={`relative h-[500px] lg:h-auto ${selectedProject.color}`}>
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover lg:sticky lg:top-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1b]/40 to-transparent lg:hidden"></div>
                </div>

                {/* Content Side */}
                <div className="p-10 lg:p-20 flex flex-col justify-start space-y-16 bg-white dark:bg-[#1a1a2e]">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.4em]">
                        {selectedProject.category}
                      </span>
                      <span className="text-[10px] font-black text-[#0e0e1b]/30 dark:text-white/30 tracking-[0.4em] uppercase">
                        Project Year {selectedProject.year}
                      </span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#0e0e1b] dark:text-white uppercase leading-none">
                      {selectedProject.title}
                    </h2>
                    <p className="text-xl font-medium text-[#0e0e1b]/50 dark:text-white/50 leading-relaxed italic">
                      "{selectedProject.rationale}"
                    </p>
                  </div>

                  <div className="space-y-12">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">01 / Objective</h4>
                      <p className="text-lg font-medium text-[#0e0e1b]/70 dark:text-white/70 leading-relaxed">
                        {selectedProject.objective}
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">02 / Software</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Houdini', 'Octane', '3DSMax', 'VRay'].map((tool) => (
                          <span key={tool} className="px-3 py-1.5 rounded-lg border border-gray-100 dark:border-white/5 text-[10px] font-bold text-[#0e0e1b]/40 dark:text-white/40 uppercase tracking-widest">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer Navigation */}
                  <div className="pt-16 mt-auto border-t border-gray-100 dark:border-white/5 space-y-8">
                    <button 
                      onClick={() => {
                        onViewCaseStudy(selectedProject);
                        setSelectedProject(null);
                      }}
                      className="w-full h-16 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-opacity-90 transition-all active:scale-95 shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
                    >
                      View Full Case Study
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>

                    <div className="flex justify-between items-center gap-4">
                      <button 
                        onClick={() => handleNavigate('prev')}
                        className="flex-1 flex items-center justify-center gap-3 h-12 rounded-xl border border-gray-100 dark:border-white/5 text-[10px] font-black uppercase tracking-widest text-[#0e0e1b]/40 dark:text-white/40 hover:bg-primary/5 hover:text-primary transition-all group"
                      >
                        <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">west</span>
                        Previous
                      </button>
                      <button 
                        onClick={() => handleNavigate('next')}
                        className="flex-1 flex items-center justify-center gap-3 h-12 rounded-xl border border-gray-100 dark:border-white/5 text-[10px] font-black uppercase tracking-widest text-[#0e0e1b]/40 dark:text-white/40 hover:bg-primary/5 hover:text-primary transition-all group"
                      >
                        Next
                        <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">east</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};