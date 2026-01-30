import React, { useState, useEffect } from 'react';

interface JournalEntry {
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  content?: string[];
}

const journalEntries: JournalEntry[] = [
  {
    date: "NOV 10, 2024",
    title: "Spatial Choreography: Mapping the Visitor Journey",
    excerpt: "How to use 3D environmental design to subconsciously guide visitor movement through complex exhibition spaces without relying on traditional signage.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200",
    readTime: "6 min read",
    content: [
      "In exhibition design, the floor plan is more than a layout—it's a script. Spatial choreography is the art of designing paths that feel intuitive rather than forced. By using lighting gradients and varying floor textures in our 3D models, we can lead a visitor from the high-energy entrance to a quiet consultation zone with zero friction.",
      "One technique I often employ is 'Visual Anchoring'. In a 3D workspace like 3DSMax, I place high-contrast architectural features at key intersection points. These act as subconscious beacons, drawing people deeper into the brand story without them realizing they are being guided.",
      "The ultimate goal of 3D exhibition design is to minimize cognitive load. If a visitor has to stop and think about where to go next, the design has failed. We use simulation tools to predict bottlenecks and adjust the 3D volume of the booth to ensure a fluid, organic experience.",
      "By analyzing heatmaps from previous physical installations, we refine our digital twins to ensure that the most critical brand messages are positioned in high-dwell zones, optimized by both sightlines and acoustic comfort."
    ]
  },
  {
    date: "OCT 28, 2024",
    title: "The Volumetric Monolith: Light as Structure",
    excerpt: "Exploring the shift from physical walls to light-based architecture in modern trade shows. Why shadows are just as important as the pixels we render.",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200",
    readTime: "7 min read",
    content: [
      "We are entering an era where physical materials in exhibitions are becoming secondary to volumetric light. In my recent work for global tech brands, we've replaced heavy MDF walls with light-beams and atmospheric fog, creating 'solid' spaces that exist only in the visual spectrum.",
      "Rendering these spaces requires a deep understanding of light falloff and scattering. In the 3D phase, we focus heavily on how light interacts with the air itself. This 'scenographic' approach allows for highly adaptable booths that can change mood and architecture instantly via software.",
      "Lighting isn't an afterthought; it's the primary structural material. By manipulating the light's temperature and intensity, we can alter the perceived scale of a booth. A small footprint can feel infinite if the lighting is mapped to suggest a lack of boundaries.",
      "The challenge lies in the technical execution—synchronizing DMX controls with the 3D visual playback to create a seamless environment where the digital pixels on a screen bleed into the physical beams of a spotlight."
    ]
  },
  {
    date: "SEP 15, 2024",
    title: "Hybrid Brand Environments: Merging 3D and AR",
    excerpt: "The intersection of physical booth construction and digital overlays. How to build 3D assets that live in both the real world and the spectator's device.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
    readTime: "5 min read",
    content: [
      "Modern exhibitions are no longer confined to the physical build. We are now designing for 'Hybrid Realities' where the 3D asset used for the build is the same asset used for an AR overlay on a visitor's phone.",
      "Consistency between the physical and digital is the biggest challenge. This requires a 'Digital Twin' approach. Every screw and material finish in the physical booth is reflected in the high-fidelity 3D model, ensuring that when a visitor points their phone at a blank wall, the digital content fits perfectly into the physical gaps.",
      "Designing for hybrid spaces means thinking about 'Layered Storytelling'. The physical space provides the emotional impact, while the digital layer provides the data and deep-dive information. It's a dance between weight and weightlessness.",
      "We utilize real-time engines like Unreal to prototype these experiences, allowing stakeholders to walk through the booth in VR while simultaneously viewing the AR layers that their customers will eventually interact with."
    ]
  }
];

export const JournalPage: React.FC = () => {
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    if (selectedEntry) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedEntry]);

  return (
    <section className="w-full max-w-[1200px] mx-auto px-8 md:px-16 py-12 lg:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-20 space-y-4">
        <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Design Insights</p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-[#0e0e1b] dark:text-white uppercase">
          JOURNAL
        </h1>
      </div>

      <div className="space-y-24">
        {journalEntries.map((entry, idx) => (
          <article 
            key={idx} 
            className="group grid md:grid-cols-12 gap-8 md:gap-16 items-start cursor-pointer"
            onClick={() => setSelectedEntry(entry)}
          >
            {/* Meta Info */}
            <div className="md:col-span-3 space-y-2">
              <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em]">{entry.date}</p>
              <p className="text-xs font-bold text-[#0e0e1b]/40 dark:text-white/40 uppercase tracking-widest">{entry.readTime}</p>
            </div>

            {/* Content Body */}
            <div className="md:col-span-6 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-[#0e0e1b] dark:text-white group-hover:text-primary transition-colors duration-300">
                {entry.title}
              </h2>
              <p className="text-lg text-[#0e0e1b]/60 dark:text-white/60 leading-relaxed font-medium">
                {entry.excerpt}
              </p>
              <div className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-[#0e0e1b] dark:text-white border-b-2 border-primary/20 group-hover:border-primary transition-all pb-1">
                Explore Insight
                <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="md:col-span-3">
              <div className="aspect-square rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 bg-gray-100 dark:bg-white/5 shadow-xl shadow-black/5">
                <img 
                  src={entry.image} 
                  alt={entry.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Detail Modal */}
      <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 ${selectedEntry ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-[#0e0e1b]/80 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${selectedEntry ? 'opacity-100 backdrop-blur-2xl' : 'opacity-0 backdrop-blur-none'}`}
          onClick={() => setSelectedEntry(null)}
        ></div>

        {/* Modal Container */}
        <div className={`relative w-full max-w-5xl bg-white dark:bg-[#1a1a2e] rounded-[3rem] shadow-2xl overflow-hidden transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${selectedEntry ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-12 opacity-0'}`}>
          <button 
            onClick={() => setSelectedEntry(null)}
            className="absolute top-8 right-8 z-30 size-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#0e0e1b] dark:text-white transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary hover:rotate-90 active:scale-90"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {selectedEntry && (
            <div className="h-full max-h-[85vh] overflow-y-auto">
              {/* Header Image */}
              <div className="relative w-full h-[400px] md:h-[500px]">
                <img 
                  src={selectedEntry.image} 
                  alt={selectedEntry.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1b]/60 to-transparent"></div>
                <div className="absolute bottom-12 left-12 right-12">
                   <p className="text-[10px] font-black uppercase text-primary tracking-[0.4em] mb-4 bg-white/10 backdrop-blur-md w-fit px-4 py-2 rounded-full border border-white/20">
                    {selectedEntry.date} — {selectedEntry.readTime}
                  </p>
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase leading-[0.9]">
                    {selectedEntry.title}
                  </h2>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-10 md:p-20 space-y-12 bg-white dark:bg-[#1a1a2e]">
                <div className="max-w-3xl mx-auto space-y-8">
                  <p className="text-2xl font-black text-primary italic leading-relaxed">
                    {selectedEntry.excerpt}
                  </p>
                  
                  <div className="space-y-8 text-lg md:text-xl text-[#0e0e1b]/70 dark:text-white/70 leading-relaxed font-medium">
                    {selectedEntry.content?.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Share / Footer Section */}
                  <div className="pt-16 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row gap-8 justify-between items-center">
                    <div className="flex gap-4">
                      <button className="px-6 py-3 rounded-xl border border-gray-100 dark:border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Share Insight</button>
                      <button className="px-6 py-3 rounded-xl border border-gray-100 dark:border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Save for Later</button>
                    </div>
                    <button 
                      onClick={() => setSelectedEntry(null)}
                      className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline underline-offset-8"
                    >
                      Back to Journal
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pagination or Load More */}
      <div className="mt-32 pt-12 border-t border-gray-200/60 dark:border-white/10 flex justify-center">
        <button className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0e0e1b]/40 dark:text-white/40 hover:text-primary transition-colors flex items-center gap-4 group">
          Load more articles
          <span className="size-2 rounded-full bg-primary/20 group-hover:bg-primary group-hover:scale-150 transition-all"></span>
        </button>
      </div>
    </section>
  );
};