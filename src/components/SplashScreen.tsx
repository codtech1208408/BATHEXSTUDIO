import React, { useEffect, useState } from 'react';

export const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 3200);
    const doneTimer = setTimeout(() => {
      onDone();
    }, 3700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FAF8F4] px-6 transition-opacity duration-500 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle Marble Texture & Soft Bathtub Background at Bottom */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(212,162,76,0.12), transparent 55%), radial-gradient(circle at 80% 75%, rgba(12,24,45,0.08), transparent 55%)',
        }}
      />
      <img
        src="/images/pkg-suite.png"
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 h-[42vh] w-full object-cover object-bottom opacity-[0.14] sm:h-[48vh]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4]/70 to-transparent" />

      {/* Top-Left Navy & Gold Curved Wave */}
      <svg
        viewBox="0 0 500 220"
        className="pointer-events-none absolute left-0 top-0 w-72 sm:w-[420px]"
        preserveAspectRatio="none"
      >
        <path d="M0,0 L420,0 C280,65 130,115 0,205 Z" fill="#0B1B34" />
        <path
          d="M0,192 C135,105 280,55 415,0 L435,0 C295,62 145,116 0,210 Z"
          fill="url(#splashGoldTop)"
        />
        <defs>
          <linearGradient id="splashGoldTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8872E" />
            <stop offset="50%" stopColor="#ECCB78" />
            <stop offset="100%" stopColor="#B8872E" />
          </linearGradient>
        </defs>
      </svg>

      {/* Bottom-Right Navy & Gold Curved Wave */}
      <svg
        viewBox="0 0 500 220"
        className="pointer-events-none absolute bottom-0 right-0 w-72 sm:w-[420px]"
        preserveAspectRatio="none"
      >
        <path d="M500,220 L80,220 C220,155 370,105 500,15 Z" fill="#0B1B34" />
        <path
          d="M500,28 C365,115 220,165 85,220 L65,220 C205,158 355,104 500,10 Z"
          fill="url(#splashGoldBottom)"
        />
        <defs>
          <linearGradient id="splashGoldBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8872E" />
            <stop offset="50%" stopColor="#ECCB78" />
            <stop offset="100%" stopColor="#B8872E" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Brand Showcase */}
      <div className="relative z-10 flex flex-col items-center text-center animate-page-enter">
        <img
          src="/images/bx-emblem.png"
          alt="Bathex Studio"
          className="h-28 w-auto object-contain drop-shadow-md sm:h-36"
        />

        <h1 className="mt-2 font-sans text-2xl font-extrabold tracking-[0.06em] sm:text-4xl">
          <span className="text-[#0B1B34]">BATHEX </span>
          <span className="text-[#C79335]">STUDIO</span>
        </h1>

        <div className="mt-1.5 flex items-center gap-2.5">
          <span className="h-[1.5px] w-7 bg-[#C79335]" />
          <span className="font-serif text-xs italic text-[#1E2F4D] sm:text-sm">
            Where Luxury Meets Comfort
          </span>
          <span className="h-[1.5px] w-7 bg-[#C79335]" />
        </div>

        {/* Welcome To */}
        <div className="mt-9 flex items-center gap-3">
          <span className="h-px w-12 bg-slate-300" />
          <span className="text-xs font-medium text-slate-700 sm:text-sm">Welcome to</span>
          <span className="h-px w-12 bg-slate-300" />
        </div>

        <p className="mt-1.5 text-base font-extrabold tracking-[0.08em] text-[#0B1B34] sm:text-lg">
          BATHEX STUDIO
        </p>

        {/* Dual-Tone Navy & Gold Spinner */}
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D4A24C] border-t-[#0B1B34] border-r-[#0B1B34]" />
          <span className="text-xs font-medium tracking-wide text-slate-600">Loading...</span>
        </div>
      </div>
    </div>
  );
};
