import React from 'react';
import { STUDIO_CONTACT } from '../data/studioData';

interface SaikrishnaSealProps {
  size?: number;
  showOrbit?: boolean;
  tone?: 'dark' | 'light';
  className?: string;
}

export const SaikrishnaSeal: React.FC<SaikrishnaSealProps> = ({
  size = 140,
  showOrbit = false,
  tone = 'light',
  className = '',
}) => {
  const ringClass =
    tone === 'dark'
      ? 'border-[#D4AF37]/38'
      : 'border-[#D4AF37]/45';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {showOrbit && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-2.5 rounded-full border ${ringClass}`}
        />
      )}

      <div className="relative z-10 h-full w-full overflow-hidden rounded-full border border-[#D4AF37]/35 bg-[#1B0917] shadow-[0_8px_22px_rgba(14,4,12,0.34)]">
        <img
          src={STUDIO_CONTACT.logoPath}
          alt="Saikrishna Graphics & Offset Printers, Hiramandalam — Est. 2004 Official Logo"
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          className="h-full w-full rounded-full object-contain"
        />
      </div>
    </div>
  );
};
