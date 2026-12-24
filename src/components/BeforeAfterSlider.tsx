import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  alt: string;
  className?: string;
  initialPosition?: number;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  alt,
  className = 'h-52',
  initialPosition = 50,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => {
        e.stopPropagation();
        setDragging(true);
        updateFromClientX(e.clientX);
      }}
      onMouseMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchStart={(e) => {
        e.stopPropagation();
        setDragging(true);
        if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
      }}
      onTouchEnd={() => setDragging(false)}
      onClick={(e) => e.stopPropagation()}
      className={`relative w-full select-none overflow-hidden bg-navy ${className} cursor-ew-resize`}
    >
      {/* After Image (Full Background) */}
      <img
        src={afterImage}
        alt={`${alt} After`}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped to Left of Slider) */}
      <img
        src={beforeImage}
        alt={`${alt} Before`}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Vertical Gold Divider & Circular Handle */}
      <div
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute bottom-0 top-0 z-10 w-0.5 -translate-x-1/2 bg-gold shadow-[0_0_8px_rgba(200,155,60,0.8)]"
      >
        <div className="gold-gradient absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-navy shadow-lg">
          <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
          <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
        </div>
      </div>

      {/* BEFORE & AFTER Labels */}
      <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded bg-navy/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
        BEFORE
      </span>
      <span className="gold-gradient pointer-events-none absolute bottom-3 right-3 z-10 rounded px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy shadow">
        AFTER
      </span>
    </div>
  );
};
