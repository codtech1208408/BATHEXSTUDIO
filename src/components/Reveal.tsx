import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-in';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform: Record<RevealVariant, string> = {
    'fade-up': 'opacity-0 translate-y-6',
    'slide-left': 'opacity-0 -translate-x-6',
    'slide-right': 'opacity-0 translate-x-6',
    'zoom-in': 'opacity-0 scale-95',
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hiddenTransform[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
};
