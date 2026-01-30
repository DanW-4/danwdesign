import React, { useMemo } from 'react';
import { StatItem } from './StatItem';
import { projects } from '../data/projects';

interface HeroProps {
  onNavigate: (page: 'home' | 'about' | 'projects' | 'journal') => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onContactClick }) => {
  // Select a random project once on component load
  const featuredProject = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * projects.length);
    return projects[randomIndex];
  }, []);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 lg:py-20 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
      {/* Content Column */}
      <div className="flex-1 space-y-10 order-2 lg:order-1">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/10 dark:bg-primary/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.15em]">Available for projects</span>
          </div>

          <h1 className="text-7xl md:text-8xl lg:text-[100px] font-black leading-[0.85] tracking-tighter text-[#0e0e1b] dark:text-white">
            3D <br />
            <span className="text-primary">DESIGNER</span>
          </h1>

          <p className="text-lg md:text-xl text-[#0e0e1b]/60 dark:text-white/60 max-w-lg font-medium leading-relaxed">
            Dan Walton — crafting high-end digital experiences with technical precision and a minimalist aesthetic.
          </p>
        </div>

        <div className="flex flex-wrap gap-5">
          <button 
            onClick={() => onNavigate('projects')}
            className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-base font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:translate-y-[-2px] transition-all"
          >
            View Projects
          </button>
          <button 
            onClick={onContactClick}
            className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 border-2 border-[#e7e7f3] dark:border-white/10 text-[#0e0e1b] dark:text-white text-base font-black hover:bg-white dark:hover:bg-white/5 transition-all"
          >
            Get in Touch
          </button>
        </div>

        <div className="flex gap-14 pt-12 border-t border-gray-200/60 dark:border-white/10 max-w-md">
          <StatItem value="5+" label="Years Exp." />
          <StatItem value="45+" label="Projects" />
          <StatItem value="10+" label="Countries" />
        </div>
      </div>

      {/* Visual Column */}
      <div className="flex-1 w-full max-w-[580px] lg:max-w-none order-1 lg:order-2">
        <div className="relative animate-subtle-float">
          {/* Shadow/Border Decoration */}
          <div className="absolute -top-5 -right-5 w-full h-full border-[1.5px] border-primary/20 rounded-2xl -z-10 translate-x-3 translate-y-3"></div>
          
          {/* Main Image Card */}
          <div className="bg-white dark:bg-[#1a1a2e] p-3 rounded-2xl shadow-2xl shadow-black/5 overflow-hidden ring-1 ring-black/[0.03] dark:ring-white/5 transition-transform duration-500 hover:scale-[1.01]">
            <div className={`relative aspect-[1/1] w-full rounded-xl overflow-hidden ${featuredProject.color}`}>
              <img 
                src={featuredProject.image} 
                alt={featuredProject.title}
                className="w-full h-full object-cover transition-transform duration-[2000ms] hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* Floating Focus Card - Updated to Featured Project */}
          <div className="absolute -bottom-8 -left-8 bg-white dark:bg-[#1a1a2e] p-6 rounded-3xl shadow-2xl border border-gray-100 dark:border-white/5 flex items-center gap-5 transition-all hover:scale-105 hover:-translate-y-2 cursor-default hidden md:flex min-w-[240px]">
            <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl font-bold">star</span>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-1">Featured Project</p>
              <p className="text-lg font-black text-[#0e0e1b] dark:text-white tracking-tight">{featuredProject.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};