'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-8">
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          className="barber-icon"
          style={{ filter: 'drop-shadow(0 0 20px rgba(217, 119, 6, 0.3))' }}
        >
          {/* Lewa soczewka okulara */}
          <g className="animate-glasses-left">
            <circle cx="38" cy="45" r="25" fill="none" stroke="#d97706" strokeWidth="2.5" />
            <circle cx="38" cy="45" r="20" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.3" />
          </g>
          
          {/* Prawa soczewka okulara */}
          <g className="animate-glasses-right">
            <circle cx="102" cy="45" r="25" fill="none" stroke="#d97706" strokeWidth="2.5" />
            <circle cx="102" cy="45" r="20" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.3" />
          </g>
          
          {/* Most okularów */}
          <line x1="63" y1="45" x2="77" y2="45" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />

          {/* Lewy koniec wąsa */}
          <path
            d="M 38 80 Q 30 88, 20 90"
            fill="none"
            stroke="#d97706"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-mustache-left"
          />
          
          {/* Środek wąsa */}
          <path
            d="M 70 85 Q 70 92, 70 95"
            fill="none"
            stroke="#d97706"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          
          {/* Prawy koniec wąsa */}
          <path
            d="M 102 80 Q 110 88, 120 90"
            fill="none"
            stroke="#d97706"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-mustache-right"
          />
        </svg>

        <div className="flex gap-2">
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}
