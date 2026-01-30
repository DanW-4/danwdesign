import React, { useState } from 'react';

const brands = [
  "NIKE", "APPLE", "TESLA", "SPOTIFY", "ADOBE", "GOOGLE", "META", "NIKE", "APPLE", "TESLA", "SPOTIFY", "ADOBE", "GOOGLE"
];

const cvData = [
  {
    years: "2024 - Present",
    role: "Senior 3D Designer",
    company: "Future Lab Studio",
    projects: ["Aether UI", "Kinetic Flow"],
    skills: ["Technical Direction", "Spatial Computing", "Real-time Systems"],
    tools: ["Houdini", "Unreal Engine 5", "Octane"]
  },
  {
    years: "2022 - 2024",
    role: "Lead 3D Visualiser",
    company: "Studio Mono",
    projects: ["Neon Monolith", "Urban Pulse"],
    skills: ["Architecture Viz", "Lighting Direction", "Procedural Modeling"],
    tools: ["3DSMax", "V-Ray", "Redshift"]
  },
  {
    years: "2020 - 2022",
    role: "Motion Designer",
    company: "Aetherial Media",
    projects: ["Organic Systems", "Fluid Dynamics"],
    skills: ["VFX Animation", "Dynamic Simulations", "Art Direction"],
    tools: ["After Effects", "Houdini", "C4D"]
  },
  {
    years: "2018 - 2020",
    role: "Junior 3D Artist",
    company: "Pixel & Build",
    projects: ["Concept Series", "Material Studies"],
    skills: ["Concept Design", "Hard Surface Modeling", "Texturing"],
    tools: ["Photoshop", "Substance Painter", "AutoCAD"]
  }
];

export const AboutPage: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 lg:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .mask-fade-edges {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>

      {/* Main Top Grid: Portrait and Bio */}
      <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start mb-24">
        
        {/* Left Column: Portrait */}
        <div className="lg:col-span-5">
          <div className="relative group max-w-[480px] mx-auto lg:mx-0 transition-all duration-500">
            {/* Decorative Background Element */}
            <div className="absolute -top-4 -left-4 w-full h-full border-[1.5px] border-primary/20 rounded-[2.5rem] -z-10 translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0"></div>
            
            {/* Portrait Frame */}
            <div className="aspect-[4/5] bg-white dark:bg-[#1a1a2e] p-3 rounded-[2.5rem] shadow-2xl shadow-black/5 group-hover:shadow-sm overflow-hidden ring-1 ring-black/[0.03] dark:ring-white/5 transition-all duration-500 group-hover:scale-[0.99]">
              <div className="w-full h-full rounded-[2rem] overflow-hidden bg-gray-100 dark:bg-[#0e0e1b]">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1200" 
                  alt="Dan Walton Portrait"
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Title & Bio */}
        <div className="lg:col-span-7 pt-2">
          <div className="space-y-12">
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase text-primary tracking-[0.5em] mb-4">3D Designer</p>
              <h1 className="text-7xl md:text-8xl lg:text-[120px] font-black leading-[0.85] tracking-tighter text-[#0e0e1b] dark:text-white uppercase mb-10">
                ABOUT
              </h1>
            </div>

            <div className="space-y-10 max-w-2xl">
              <p className="text-3xl font-medium leading-tight text-[#0e0e1b] dark:text-white tracking-tight">
                Based in London, I've spent years pushing the boundaries of digital space through technical 3D design and motion.
              </p>
              <div className="space-y-8 text-xl text-[#0e0e1b]/60 dark:text-white/60 leading-relaxed font-medium">
                <p>
                  My work sits at the intersection of aesthetic minimalism and mathematical precision. I believe that digital environments should not just be viewed, but felt. By focusing on light, texture, and physical accuracy, I create experiences that resonate with a global audience.
                </p>
                <p>
                  Currently, I'm exploring the synergy between procedural generation and human-centered interaction design, aiming to build systems that evolve and react in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Bubbles Grid */}
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-32">
        
        {/* Bubble 1: Key Recognitions */}
        <div className="p-10 rounded-[2.5rem] bg-white dark:bg-[#1a1a2e] border border-gray-100 dark:border-white/5 shadow-xl shadow-black/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group">
          <div className="flex flex-col gap-6 mb-10">
            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-2xl font-bold">emoji_events</span>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Accolades</p>
              <h3 className="text-2xl font-black text-[#0e0e1b] dark:text-white uppercase tracking-tighter leading-none">Key Recognitions</h3>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            {[
              { year: '2023', award: 'Site of the Year', org: 'Awwwards' },
              { year: '2022', award: 'Motion Excellence', org: 'FWA' },
              { year: '2021', award: 'Design Lead', org: 'Creative Review' },
            ].map((item, idx) => (
              <span key={idx} className="px-4 py-2 rounded-xl bg-[#f6f6f8] dark:bg-white/5 text-[11px] font-bold text-[#0e0e1b]/60 dark:text-white/60 border border-gray-200 dark:border-white/10 hover:border-primary/40 transition-all cursor-default hover:text-primary flex items-center gap-2">
                <span className="text-primary/60">{item.year}</span>
                {item.award}
              </span>
            ))}
          </div>
        </div>

        {/* Bubble 2: Expertise */}
        <div className="p-10 rounded-[2.5rem] bg-white dark:bg-[#1a1a2e] border border-gray-100 dark:border-white/5 shadow-xl shadow-black/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group">
          <div className="flex flex-col gap-6 mb-10">
            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-2xl font-bold">architecture</span>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Core Skills</p>
              <h3 className="text-2xl font-black text-[#0e0e1b] dark:text-white uppercase tracking-tighter leading-none">Expertise</h3>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            {['3D Visualisation', 'Concept Design', 'Rendering', '3D Modelling', 'Creative Lead', 'Environments'].map((skill) => (
              <span key={skill} className="px-4 py-2 rounded-xl bg-[#f6f6f8] dark:bg-white/5 text-[11px] font-bold text-[#0e0e1b]/60 dark:text-white/60 border border-gray-200 dark:border-white/10 hover:border-primary/40 transition-all cursor-default hover:text-primary">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Bubble 3: Software */}
        <div className="p-10 rounded-[2.5rem] bg-white dark:bg-[#1a1a2e] border border-gray-100 dark:border-white/5 shadow-xl shadow-black/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group">
          <div className="flex flex-col gap-6 mb-10">
            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-2xl font-bold">terminal</span>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Technical Tools</p>
              <h3 className="text-2xl font-black text-[#0e0e1b] dark:text-white uppercase tracking-tighter leading-none">Software</h3>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            {['Houdini', 'Octane Render', '3DSMax', 'AutoCAD', 'V-Ray', 'Redshift', 'After Effects', 'Photoshop'].map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-xl bg-[#f6f6f8] dark:bg-white/5 text-[11px] font-bold text-[#0e0e1b]/60 dark:text-white/60 border border-gray-200 dark:border-white/10 hover:border-primary/40 transition-all cursor-default hover:text-primary">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive CV / Timeline Section */}
      <div className="mb-32 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="text-[10px] font-black uppercase text-primary tracking-[0.5em]">Experience</p>
            <h2 className="text-6xl font-black tracking-tighter text-[#0e0e1b] dark:text-white uppercase">
              Interactive <span className="text-primary">Timeline</span>
            </h2>
          </div>
          <p className="text-sm font-bold text-[#0e0e1b]/40 dark:text-white/40 uppercase tracking-widest max-w-[280px] md:text-right leading-relaxed">
            Hover years for highlights. <br />
            Click roles for technical details.
          </p>
        </div>

        <div className="relative space-y-4">
          {cvData.map((item, idx) => (
            <div 
              key={idx}
              className={`group relative overflow-hidden rounded-[2.5rem] transition-all duration-500 border ${expandedIndex === idx ? 'bg-white dark:bg-white/5 border-primary/20 shadow-2xl scale-[1.01]' : 'bg-[#f6f6f8] dark:bg-white/[0.02] border-transparent hover:border-gray-200 dark:hover:border-white/10'}`}
            >
              <div 
                className="flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:p-12 cursor-pointer gap-6"
                onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                onMouseEnter={() => setHoveredYear(item.years)}
                onMouseLeave={() => setHoveredYear(null)}
              >
                <div className="flex items-center gap-12">
                  <span className={`text-xl font-black tracking-tighter transition-all duration-300 ${hoveredYear === item.years ? 'text-primary scale-110' : 'text-[#0e0e1b]/20 dark:text-white/20'}`}>
                    {item.years}
                  </span>
                  <div>
                    <h4 className="text-3xl font-black text-[#0e0e1b] dark:text-white tracking-tighter uppercase leading-none mb-2">
                      {item.role}
                    </h4>
                    <p className="text-sm font-bold text-primary uppercase tracking-widest">{item.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Subtle Project Highlight on Hover Year */}
                  <div className={`hidden lg:flex items-center gap-3 transition-all duration-500 ${hoveredYear === item.years ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                    {item.projects.map(p => (
                      <span key={p} className="text-[10px] font-black uppercase tracking-widest text-[#0e0e1b]/30 dark:text-white/30 border border-gray-200 dark:border-white/10 px-3 py-1 rounded-full whitespace-nowrap">
                        {p}
                      </span>
                    ))}
                  </div>
                  
                  <div className={`size-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center transition-all duration-500 ${expandedIndex === idx ? 'bg-primary border-primary rotate-45' : 'group-hover:border-primary group-hover:bg-primary/5'}`}>
                    <span className={`material-symbols-outlined text-xl transition-colors ${expandedIndex === idx ? 'text-white' : 'group-hover:text-primary'}`}>
                      add
                    </span>
                  </div>
                </div>
              </div>

              {/* Expanding Details Section */}
              <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${expandedIndex === idx ? 'grid-rows-[1fr] opacity-100 pb-12' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden px-8 md:px-12">
                  <div className="flex flex-col md:flex-row gap-12 pt-8 border-t border-gray-100 dark:border-white/5">
                    <div className="flex-1 space-y-6">
                      <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Core Skillset</p>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map(skill => (
                          <span key={skill} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/5 text-xs font-bold text-[#0e0e1b] dark:text-white">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 space-y-6">
                      <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Technical Tools</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tools.map(tool => (
                          <span key={tool} className="px-4 py-2 rounded-xl border border-primary/20 text-xs font-black text-primary uppercase tracking-widest">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand Logo Slider Section */}
      <div className="space-y-12 py-16 border-t border-gray-200/60 dark:border-white/10">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#0e0e1b]/30 dark:text-white/30 whitespace-nowrap">Collaborative Industry Partners</p>
          <div className="h-[1px] bg-gray-200 dark:bg-white/5 flex-1 ml-10 hidden sm:block"></div>
        </div>
        
        <div className="relative overflow-hidden py-4 mask-fade-edges">
          <div className="animate-marquee gap-20 md:gap-32 items-center">
            {brands.map((brand, idx) => (
              <span 
                key={idx} 
                className="text-4xl md:text-6xl font-black tracking-tighter text-[#0e0e1b]/10 dark:text-white/10 hover:text-primary transition-all duration-700 cursor-default whitespace-nowrap select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
