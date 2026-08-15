import React from 'react';

interface BrandLogoProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  theme = 'dark',
  size = 'md',
  showSubtitle = true,
  className = '',
  onClick,
}) => {
  const isDark = theme === 'dark';

  const sizeClasses = {
    sm: {
      title: 'text-lg sm:text-xl',
      subtitle: 'text-[7px] sm:text-[8px] tracking-[0.08em]',
      star: 'w-3.5 h-4.5 -mt-1.5',
    },
    md: {
      title: 'text-xl sm:text-2xl',
      subtitle: 'text-[8.5px] sm:text-[9.5px] tracking-[0.1em]',
      star: 'w-4 h-5 sm:w-4.5 sm:h-5.5 -mt-2',
    },
    lg: {
      title: 'text-2xl sm:text-3xl md:text-4xl',
      subtitle: 'text-[10px] sm:text-xs tracking-[0.12em]',
      star: 'w-5 h-6 sm:w-6 sm:h-7 -mt-2.5',
    },
  }[size];

  return (
    <div
      id="brand-logo"
      onClick={onClick}
      className={`inline-flex flex-col select-none cursor-pointer leading-none group ${className}`}
    >
      {/* WashBar Title with Brand Sparkle Icon */}
      <div className="flex items-baseline font-black tracking-[-0.03em]">
        <span className={isDark ? 'text-white' : 'text-[#0D1B3E]'}>
          <span className={sizeClasses.title}>Wash</span>
        </span>
        <span className="text-[#094BC4] flex items-center">
          <span className={sizeClasses.title}>Bar</span>
          {/* Brand Sparkle Star with Droplet Icon */}
          <svg
            viewBox="0 0 24 32"
            fill="currentColor"
            className={`${sizeClasses.star} text-[#094BC4] inline-block ml-0.5 flex-shrink-0`}
            aria-hidden="true"
          >
            {/* 4-pointed sparkle */}
            <path d="M12 2 C12 7.5 16 11.5 21.5 11.5 C16 11.5 12 15.5 12 21 C12 15.5 8 11.5 2.5 11.5 C8 11.5 12 7.5 12 2 Z" />
            {/* Water droplet under sparkle */}
            <path d="M12 24 C10.2 24 9 25.2 9 27 C9 28.6 10.3 29.8 12 29.8 C13.7 29.8 15 28.6 15 27 C15 25.2 13.8 24 12 24 Z" />
          </svg>
        </span>
      </div>

      {/* Subtitle: PREMIUM LAUNDRY & DRY-CLEANING */}
      {showSubtitle && (
        <span
          className={`font-extrabold uppercase mt-1 ${sizeClasses.subtitle} ${
            isDark ? 'text-white/90' : 'text-[#0D1B3E]'
          }`}
          style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}
        >
          Premium Laundry & Dry-Cleaning
        </span>
      )}
    </div>
  );
};
