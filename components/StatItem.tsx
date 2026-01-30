
import React from 'react';

interface StatItemProps {
  value: string;
  label: string;
}

export const StatItem: React.FC<StatItemProps> = ({ value, label }) => {
  return (
    <div>
      <p className="text-4xl font-black text-primary tracking-tighter mb-1">{value}</p>
      <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0e0e1b]/40 dark:text-white/40 whitespace-nowrap">
        {label}
      </p>
    </div>
  );
};
