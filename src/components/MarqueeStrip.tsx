import React from 'react';
import { Sparkles } from 'lucide-react';
import { marqueeItems } from '../data/portfolio';

export const MarqueeStrip: React.FC = () => {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <div className="marquee-item" key={`${label}-${idx}`}>
            <span className="marquee-dot">
              <Sparkles size={13} strokeWidth={2} />
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
