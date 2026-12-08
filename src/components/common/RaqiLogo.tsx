import React from 'react';

interface RaqiLogoProps {
  className?: string;
  variant?: 'full' | 'monogram' | 'horizontal' | 'wordmark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  lightMode?: boolean;
}

export const RaqiLogo: React.FC<RaqiLogoProps> = ({
  className = '',
  variant = 'horizontal',
  size = 'md',
  lightMode = false
}) => {
  const fillColor = lightMode ? '#121212' : '#ffffff';
  const accentColor = '#9E824C';
  const textColor = lightMode ? 'text-[#121212]' : 'text-white';
  const subtextColor = lightMode ? 'text-[#9E824C]' : 'text-[#C8B38A]';
  const lineColor = lightMode ? 'bg-[#121212]/30' : 'bg-white/30';

  // Clean geometric luxury "JF" monogram emblem for jiji Fahion
  const renderJFEmblem = (svgClass: string) => (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={svgClass}
      aria-label="jiji Fahion Monogram"
    >
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="18"
        stroke={fillColor}
        strokeWidth="3.5"
      />
      <rect
        x="11"
        y="11"
        width="98"
        height="98"
        rx="12"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      {/* Stylized J */}
      <path
        d="M48 28H60V72C60 83.5 52.5 92 40.5 92C33.5 92 27.5 89 24 84L31.5 76.5C33.8 79.2 36.8 81 40.2 81C45.5 81 48 77.5 48 71.5V28Z"
        fill={fillColor}
      />
      {/* Stylized F */}
      <path
        d="M68 28H96V38.5H79.5V54.5H93V65H79.5V90H68V28Z"
        fill={accentColor}
      />
    </svg>
  );

  // MONOGRAM ONLY
  if (variant === 'monogram') {
    const sizeClasses = {
      sm: 'w-6 h-6',
      md: 'w-8 h-8',
      lg: 'w-12 h-12',
      xl: 'w-16 h-16',
      '2xl': 'w-24 h-24'
    }[size];

    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderJFEmblem(sizeClasses)}
      </div>
    );
  }

  // FULL VERTICAL EMBLEM + WORDMARK
  if (variant === 'full') {
    const emblemSize = {
      sm: 'w-12 h-12',
      md: 'w-16 h-16',
      lg: 'w-24 h-24',
      xl: 'w-32 h-32',
      '2xl': 'w-40 h-40'
    }[size];

    const titleSize = {
      sm: 'text-xl',
      md: 'text-2xl',
      lg: 'text-4xl',
      xl: 'text-5xl',
      '2xl': 'text-6xl'
    }[size];

    const styleSize = {
      sm: 'text-[9px]',
      md: 'text-[10px]',
      lg: 'text-xs',
      xl: 'text-sm',
      '2xl': 'text-base'
    }[size];

    const lineThickness = size === 'sm' ? 'h-[1px] w-4' : size === 'md' ? 'h-[1px] w-6' : 'h-[1.5px] w-8 sm:w-10';

    return (
      <div className={`inline-flex flex-col items-center justify-center text-center select-none ${className}`}>
        <div className="mb-4 sm:mb-5">
          {renderJFEmblem(emblemSize)}
        </div>

        <div className={`font-serif font-bold tracking-[0.14em] ${titleSize} ${textColor} leading-none`}>
          jiji Fahion
        </div>

        <div className={`flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-2.5 ${subtextColor}`}>
          <span className={`${lineThickness} ${lineColor}`} />
          <span className={`font-sans font-semibold uppercase tracking-[0.35em] pl-[0.35em] ${styleSize} leading-none`}>
            TUNIS · ATELIER
          </span>
          <span className={`${lineThickness} ${lineColor}`} />
        </div>
      </div>
    );
  }

  // WORDMARK ONLY
  if (variant === 'wordmark') {
    const titleSize = {
      sm: 'text-base tracking-[0.12em]',
      md: 'text-xl tracking-[0.14em]',
      lg: 'text-2xl tracking-[0.16em]',
      xl: 'text-3xl tracking-[0.18em]',
      '2xl': 'text-4xl tracking-[0.2em]'
    }[size];

    const styleSize = {
      sm: 'text-[8px]',
      md: 'text-[9px]',
      lg: 'text-[10px]',
      xl: 'text-xs',
      '2xl': 'text-sm'
    }[size];

    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <div className={`font-serif font-bold ${titleSize} ${textColor} leading-none`}>
          jiji Fahion
        </div>
        <div className={`flex items-center justify-center gap-2 mt-1.5 ${subtextColor}`}>
          <span className={`h-[1px] w-4 ${lineColor}`} />
          <span className={`font-sans font-semibold uppercase tracking-[0.32em] pl-[0.32em] ${styleSize} leading-none`}>
            TUNIS
          </span>
          <span className={`h-[1px] w-4 ${lineColor}`} />
        </div>
      </div>
    );
  }

  // HORIZONTAL COMPACT LOCKUP (Header / Navigation)
  const iconSize = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12',
    '2xl': 'w-16 h-16'
  }[size];

  const brandTextSize = {
    sm: 'text-base tracking-[0.06em]',
    md: 'text-lg sm:text-xl tracking-[0.08em]',
    lg: 'text-2xl tracking-[0.1em]',
    xl: 'text-3xl tracking-[0.12em]',
    '2xl': 'text-4xl tracking-[0.14em]'
  }[size];

  const subTextSize = {
    sm: 'text-[7px]',
    md: 'text-[8px] sm:text-[9px]',
    lg: 'text-[10px]',
    xl: 'text-xs',
    '2xl': 'text-sm'
  }[size];

  const barWidth = size === 'sm' ? 'w-2.5' : size === 'md' ? 'w-3.5 sm:w-4' : 'w-5';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <div className="shrink-0">
        {renderJFEmblem(iconSize)}
      </div>

      <div className="flex flex-col items-start justify-center">
        <span className={`font-serif font-bold ${brandTextSize} ${textColor} leading-none whitespace-nowrap`}>
          jiji Fahion
        </span>
        <div className={`flex items-center gap-1.5 mt-1 ${subtextColor}`}>
          <span className={`h-[1px] ${barWidth} ${lineColor}`} />
          <span className={`font-sans font-semibold uppercase tracking-[0.32em] ${subTextSize} leading-none whitespace-nowrap`}>
            TUNIS · ATELIER
          </span>
        </div>
      </div>
    </div>
  );
};
