import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full px-8 md:px-16 py-10 mt-auto flex flex-col md:flex-row justify-between items-center max-w-[1440px] mx-auto">
      {/* Social Links */}
      <div className="flex gap-10 mb-8 md:mb-0">
        <a href="https://www.linkedin.com/in/danielwalton4/" target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/40 dark:text-white/40 hover:text-primary transition-colors">LinkedIn</a>
        <a href="https://www.instagram.com/dan.walton_/" target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/40 dark:text-white/40 hover:text-primary transition-colors">Instagram</a>
        <a href="mailto:danwalton100@gmail.com" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/40 dark:text-white/40 hover:text-primary transition-colors">Email</a>
      </div>

      {/* Info & Location */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/40 dark:text-white/40">
          ©2024 Dan Walton Portfolio
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e1b]/40 dark:text-white/40">
          <span className="material-symbols-outlined text-[14px]">location_on</span>
          Based in London, UK
        </span>
      </div>
    </footer>
  );
};