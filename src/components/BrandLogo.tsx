import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  dark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  dark = false,
}) => {
  if (dark) {
    return (
      <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
        <div
          className={`shrink-0 overflow-hidden rounded-lg bg-white px-1 py-0.5 ${
            compact ? 'h-11 w-14' : 'h-14 w-20 sm:h-16 sm:w-24'
          }`}
        >
          <img
            src="/images/logo-horizontal.png"
            alt="BX Bathex Studio"
            className="h-full w-full object-cover object-left"
          />
        </div>
        <div className="flex flex-col items-center leading-none">
          <div
            className={`flex items-baseline gap-1 tracking-wide ${
              compact ? 'text-base' : 'gap-1.5 text-2xl sm:text-3xl'
            }`}
          >
            <span className="font-extrabold text-white">BATHEX</span>
            <span className="font-semibold text-gold-light">STUDIO</span>
          </div>
          <div
            className={`mt-1 flex items-center gap-1 italic text-white/80 ${
              compact ? 'text-[8.5px]' : 'gap-1.5 text-xs'
            }`}
          >
            <span className={`h-[1.5px] bg-gold ${compact ? 'w-2.5' : 'w-4'}`} />
            <span className="whitespace-nowrap">Where Luxury Meets Comfort</span>
            <span className={`h-[1.5px] bg-gold ${compact ? 'w-2.5' : 'w-4'}`} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={compact ? '/images/logo-mobile.png' : '/images/logo-horizontal.png'}
      alt="Bathex Studio — Where Luxury Meets Comfort"
      className={`w-auto object-contain ${
        compact
          ? 'h-12 w-full max-w-[235px] object-left sm:h-12 sm:max-w-none'
          : 'h-14 sm:h-16 lg:h-[68px]'
      }`}
    />
  );
};
