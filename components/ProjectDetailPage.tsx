import React, { useState, useEffect } from 'react';
import { Project } from '../data/projects';

interface ProjectDetailPageProps {
  project: Project;
  nextProject: Project;
  onBack: () => void;
  onNextProject: (project: Project) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, nextProject, onBack, onNextProject }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Prevent scrolling when image viewer is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 lg:py-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Back Header */}
      <div className="flex items-center gap-6 mb-16">
        <button 
          onClick={onBack}
          className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#0e0e1b]/40 dark:text-white/40 hover:text-primary transition-colors"
        >
          <div className="size-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
            <span className="material-symbols-outlined text-xl">west</span>
          </div>
          Back to Projects
        </button>
      </div>

      {/* Hero Section */}
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-32 items-end">
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.4em]">
              {project.category}
            </span>
            <span className="text-[10px] font-black text-[#0e0e1b]/30 dark:text-white/30 tracking-[0.4em] uppercase">
              Project Series {project.year}
            </span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] text-[#0e0e1b] dark:text-white uppercase">
            {project.title.split(' ')[0]} <br />
            <span className="text-primary">{project.title.split(' ')[1] || ''}</span>
          </h1>
          <p className="text-2xl font-medium text-[#0e0e1b]/60 dark:text-white/60 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block pb-4">
          <div className="space-y-6">
            <div className="h-[1px] bg-gray-200 dark:bg-white/5"></div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/30 dark:text-white/30 mb-2">Role</p>
                <p className="text-sm font-black text-[#0e0e1b] dark:text-white">Lead 3D Artist</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/30 dark:text-white/30 mb-2">Tools</p>
                <p className="text-sm font-black text-[#0e0e1b] dark:text-white">Houdini, Octane</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className={`w-full aspect-[21/9] rounded-[3rem] overflow-hidden ${project.color} mb-32 shadow-2xl group cursor-pointer`} onClick={() => setSelectedImage(project.image)}>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
        />
      </div>

      {/* Detailed Content Grid */}
      <div className="grid md:grid-cols-3 gap-16 lg:gap-24 mb-32 border-t border-gray-200/60 dark:border-white/10 pt-20">
        <div className="space-y-6">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">01 / Objective</h3>
          <p className="text-xl font-medium leading-relaxed text-[#0e0e1b]/70 dark:text-white/70">
            {project.objective}
          </p>
        </div>
        <div className="space-y-6">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">02 / Rationale</h3>
          <p className="text-xl font-medium leading-relaxed text-[#0e0e1b]/70 dark:text-white/70 italic">
            "{project.rationale}"
          </p>
        </div>
        <div className="space-y-6">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">03 / Outcome</h3>
          <p className="text-xl font-medium leading-relaxed text-[#0e0e1b]/70 dark:text-white/70">
            {project.outcome}
          </p>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="space-y-12">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#0e0e1b]/30 dark:text-white/30">Process & Renders</h3>
          <div className="flex-1 h-[1px] bg-gray-200 dark:bg-white/5 ml-12"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {project.gallery.map((img, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-square rounded-[2rem] overflow-hidden bg-gray-100 dark:bg-[#1a1a2e] transition-all hover:scale-[0.98] duration-500 cursor-pointer"
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img} 
                alt={`${project.title} detail ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-4xl font-light scale-0 group-hover:scale-100 transition-transform duration-500">fullscreen</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-40 pt-20 border-t border-gray-200/60 dark:border-white/10 flex flex-col items-center text-center space-y-12">
        <div className="space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Next Project</p>
          <h2 
            onClick={() => onNextProject(nextProject)}
            className="text-5xl md:text-7xl font-black tracking-tighter text-[#0e0e1b] dark:text-white hover:text-primary transition-colors cursor-pointer uppercase"
          >
            {nextProject.title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          <button 
            onClick={onBack}
            className="h-16 px-12 rounded-2xl border-2 border-[#0e0e1b] dark:border-white text-[#0e0e1b] dark:text-white text-xs font-black uppercase tracking-widest hover:bg-[#0e0e1b] hover:text-white dark:hover:bg-white dark:hover:text-[#0e0e1b] transition-all"
          >
            View All Work
          </button>
          <button 
            onClick={() => onNextProject(nextProject)}
            className="h-16 px-12 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest hover:bg-opacity-90 transition-all flex items-center gap-3 shadow-lg shadow-primary/20"
          >
            Next Project
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Full Screen Image Modal */}
      <div className={`fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-12 transition-all duration-500 ${selectedImage ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'}`}>
        <div 
          className="absolute inset-0 bg-[#0e0e1b]/95 backdrop-blur-xl transition-all duration-500"
          onClick={() => setSelectedImage(null)}
        ></div>
        
        <button 
          onClick={() => setSelectedImage(null)}
          className="absolute top-8 right-8 z-[310] size-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary hover:rotate-90 shadow-2xl active:scale-90"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className={`relative max-w-7xl max-h-full transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${selectedImage ? 'scale-100 translate-y-0' : 'scale-95 translate-y-12'}`}>
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Enlarged gallery view"
              className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          )}
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md">
          Click anywhere to close
        </div>
      </div>
    </section>
  );
};