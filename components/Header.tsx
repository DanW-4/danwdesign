import React, { useEffect, useState } from 'react';

interface HeaderProps {
  activePage: 'home' | 'about' | 'projects' | 'journal';
  onNavigate: (page: 'home' | 'about' | 'projects' | 'journal') => void;
  isContactOpen: boolean;
  setIsContactOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate, isContactOpen, setIsContactOpen }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark') || 
                      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <>
      <header className="w-full px-8 md:px-16 py-8 flex justify-between items-center max-w-[1440px] mx-auto relative z-20">
        {/* Logo Section */}
        <div className="flex items-center gap-4 group">
          <div 
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            {/* DW Spinning Cube Icon */}
            <div className="relative size-10 flex-shrink-0 bg-primary/5 dark:bg-primary/10 rounded-xl flex items-center justify-center shadow-lg shadow-primary/5 transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) group-hover:scale-110">
              <div className="cube-container">
                <div className="cube">
                  <div className="cube-face front">D</div>
                  <div className="cube-face back">W</div>
                  <div className="cube-face right">D</div>
                  <div className="cube-face left">W</div>
                  <div className="cube-face top">DW</div>
                  <div className="cube-face bottom">DW</div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-xl border border-white/20 pointer-events-none"></div>
            </div>
            
            {/* Text Container: Uses flex-col justify-center to handle re-centering logic */}
            <div className="flex flex-col justify-center h-10 transition-all duration-500 ease-in-out mr-4">
              <h2 className="text-xl font-black tracking-tighter uppercase whitespace-nowrap dark:text-white transition-all duration-500 leading-none">
                Dan Walton
              </h2>
              {/* Sub-text Grid: Animates from 0 height to full height on hover */}
              <div className="grid transition-all duration-500 ease-in-out grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                <div className="overflow-hidden">
                  <span className="block text-[9px] font-bold text-primary tracking-[0.3em] uppercase whitespace-nowrap pt-1.5 transition-all duration-500 translate-y-[-100%] group-hover:translate-y-0">
                    3D Design
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-4 md:gap-12">
          <nav className="hidden md:flex items-center gap-12">
            <button 
              onClick={() => onNavigate('projects')}
              className={`text-sm font-bold transition-colors ${activePage === 'projects' ? 'text-primary' : 'text-[#0e0e1b]/70 dark:text-white/70 hover:text-primary'}`}
            >
              Work
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className={`text-sm font-bold transition-colors ${activePage === 'about' ? 'text-primary' : 'text-[#0e0e1b]/70 dark:text-white/70 hover:text-primary'}`}
            >
              About
            </button>
            <button 
              onClick={() => onNavigate('journal')}
              className={`text-sm font-bold transition-colors ${activePage === 'journal' ? 'text-primary' : 'text-[#0e0e1b]/70 dark:text-white/70 hover:text-primary'}`}
            >
              Journal
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[#0e0e1b] dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center justify-center"
              aria-label="Toggle Theme"
            >
              <span className="material-symbols-outlined text-[20px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            
            <button 
              onClick={() => setIsContactOpen(true)}
              className="hidden md:block bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-black hover:bg-opacity-90 transition-all shadow-md active:scale-95"
            >
              Contact Me
            </button>

            <div className="md:hidden">
              <button 
                onClick={() => setIsContactOpen(true)}
                className="p-2 dark:text-white"
              >
                <span className="material-symbols-outlined text-2xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Contact Overlay */}
      <div className={`fixed inset-0 z-[100] flex items-center justify-center p-6 ${isContactOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none delay-500'}`}>
        <div 
          className={`absolute inset-0 bg-[#0e0e1b]/60 transition-all duration-400 cubic-bezier(0.16, 1, 0.3, 1) ${isContactOpen ? 'opacity-100 backdrop-blur-md' : 'opacity-0 backdrop-blur-none'}`}
          onClick={() => setIsContactOpen(false)}
        ></div>
        
        <div className={`relative w-full max-w-lg bg-white dark:bg-[#1a1a2e] rounded-[3rem] p-10 shadow-2xl border border-gray-100 dark:border-white/5 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isContactOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-8 opacity-0'}`}>
          <button 
            onClick={() => setIsContactOpen(false)}
            className="absolute top-8 right-8 z-[110] size-12 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/20 flex items-center justify-center text-[#0e0e1b] dark:text-white transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary hover:rotate-90 shadow-xl active:scale-90"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          <div className="space-y-8">
            <div>
              <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mb-3">Reach out</p>
              <h3 className="text-4xl font-black tracking-tighter text-[#0e0e1b] dark:text-white">Get in touch</h3>
            </div>

            <div className="grid gap-4">
              <a 
                href="mailto:danwalton100@gmail.com" 
                className="group flex items-center gap-5 p-5 rounded-2xl bg-[#f6f6f8] dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/20 transition-all"
              >
                <div className="size-12 rounded-xl bg-white dark:bg-[#0e0e1b] flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined font-bold">mail</span>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-[#0e0e1b]/40 dark:text-white/40 tracking-wider">Email</p>
                  <p className="text-lg font-bold text-[#0e0e1b] dark:text-white">danwalton100@gmail.com</p>
                </div>
              </a>

              <a 
                href="https://www.linkedin.com/in/danielwalton4/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-5 rounded-2xl bg-[#f6f6f8] dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/20 transition-all"
              >
                <div className="size-12 rounded-xl bg-white dark:bg-[#0e0e1b] flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined font-bold">alternate_email</span>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-[#0e0e1b]/40 dark:text-white/40 tracking-wider">LinkedIn</p>
                  <p className="text-lg font-bold text-[#0e0e1b] dark:text-white">in/danielwalton4</p>
                </div>
              </a>

              <a 
                href="https://www.instagram.com/dan.walton_/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-5 rounded-2xl bg-[#f6f6f8] dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-primary/20 transition-all"
              >
                <div className="size-12 rounded-xl bg-white dark:bg-[#0e0e1b] flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined font-bold">camera</span>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-[#0e0e1b]/40 dark:text-white/40 tracking-wider">Instagram</p>
                  <p className="text-lg font-bold text-[#0e0e1b] dark:text-white">@dan.walton_</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};