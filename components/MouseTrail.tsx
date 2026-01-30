import React, { useEffect, useRef } from 'react';

export const MouseTrail: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const trails = trailRefs.current;

    if (!cursor || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let ringX = 0;
    let ringY = 0;

    const trailPositions = trails.map(() => ({ x: 0, y: 0 }));

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      // Smooth movement for main cursor
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

      // Smoother lag for the ring
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      // Staggered trail particles
      trails.forEach((trail, index) => {
        if (trail) {
          const prevX = index === 0 ? cursorX : trailPositions[index - 1].x;
          const prevY = index === 0 ? cursorY : trailPositions[index - 1].y;
          
          trailPositions[index].x += (prevX - trailPositions[index].x) * 0.35;
          trailPositions[index].y += (prevY - trailPositions[index].y) * 0.35;
          
          trail.style.transform = `translate3d(${trailPositions[index].x}px, ${trailPositions[index].y}px, 0)`;
        }
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Outer focus ring */}
      <div 
        ref={ringRef}
        className="absolute top-0 left-0 size-8 -ml-4 -mt-4 rounded-full border border-primary/20 transition-opacity duration-300"
      />
      
      {/* Trail particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          className="absolute top-0 left-0 size-1 -ml-0.5 -mt-0.5 rounded-full bg-primary/40"
          style={{ 
            opacity: (1 - (i / 6)) * 0.5,
            scale: (1 - (i / 10)).toString()
          }}
        />
      ))}

      {/* Main cursor dot - Shadow updated to match digital blue #2563eb (37, 99, 235) */}
      <div 
        ref={cursorRef}
        className="absolute top-0 left-0 size-1.5 -ml-[3px] -mt-[3px] rounded-full bg-primary shadow-[0_0_10px_rgba(37,99,235,0.6)]"
      />
    </div>
  );
};