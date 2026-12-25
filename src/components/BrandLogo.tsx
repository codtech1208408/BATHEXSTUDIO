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
          className={`relative shrink-0 overflow-hidden rounded-lg bg-white px-1.5 py-1 ${
            compact ? 'h-11 w-14' : 'h-14 w-20 sm:h-16 sm:w-24'
          }`}
        >
          <img
            src="/images/logo.png"
            alt="BX Bathex Studio"
            className="h-[155%] w-full max-w-none object-cover object-top"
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

  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        <div className="relative h-10 w-14 shrink-0 overflow-hidden">
          <img
            src="/images/logo.png"
            alt="BX Bathex Studio"
            className="h-[155%] w-full max-w-none object-cover object-top"
          />
        </div>
        <div className="flex flex-col items-center leading-none">
          <div className="flex items-baseline gap-1 text-[15px] tracking-wide">
            <span className="font-extrabold text-navy">BATHEX</span>
            <span className="font-semibold text-gold-dark">STUDIO</span>
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-[8px] italic text-navy/80">
            <span className="h-[1.5px] w-2.5 bg-gold" />
            <span className="whitespace-nowrap">Where Luxury Meets Comfort</span>
            <span className="h-[1.5px] w-2.5 bg-gold" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src="/images/logo-horizontal.png"
      alt="Bathex Studio — Where Luxury Meets Comfort"
      className="h-14 w-auto object-contain sm:h-16 lg:h-[68px]"
    />
  );
};
