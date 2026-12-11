import React from 'react';

interface CornerFlourishProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
  tone?: 'gold' | 'plum';
  className?: string;
}

const POS_CLASSES: Record<CornerFlourishProps['position'], string> = {
  tl: 'left-2.5 top-2.5',
  tr: 'right-2.5 top-2.5 -scale-x-100',
  bl: 'left-2.5 bottom-2.5 -scale-y-100',
  br: 'right-2.5 bottom-2.5 -scale-x-100 -scale-y-100',
};

/**
 * Understated 1px architectural corner registration mark in warm gold or bronze-plum.
 */
export const WeddingCornerFlourish: React.FC<CornerFlourishProps> = ({
  position,
  tone = 'plum',
  className = '',
}) => {
  const stroke = tone === 'gold' ? '#D4AF37' : '#8A5A12';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`pointer-events-none absolute h-5 w-5 sm:h-6 sm:w-6 ${POS_CLASSES[position]} ${className}`}
      fill="none"
    >
      <path d="M2 24 V4 Q2 2 4 2 H24" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
      <path d="M6 14 V6 H14" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.38" />
    </svg>
  );
};

interface ShubhaDividerProps {
  tone?: 'gold' | 'plum';
  className?: string;
}

/**
 * Minimal hairline rule with a quiet centered diamond mark.
 */
export const ShubhaDivider: React.FC<ShubhaDividerProps> = ({
  tone = 'plum',
  className = '',
}) => {
  const colorClass = tone === 'gold' ? 'text-[#D4AF37]' : 'text-[#9E7318]';
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${colorClass} ${className}`}
    >
      <span className="h-[1px] w-10 sm:w-14 bg-current opacity-40" />
      <span className="h-1.5 w-1.5 rotate-45 border border-current opacity-80" />
      <span className="h-[1px] w-10 sm:w-14 bg-current opacity-40" />
    </div>
  );
};

interface WeddingCardMotifProps {
  tone?: 'gold' | 'plum';
  className?: string;
}

/**
 * Clean geometric lotus emblem for invitation stock specimens.
 */
export const WeddingCardMotif: React.FC<WeddingCardMotifProps> = ({
  tone = 'plum',
  className = '',
}) => {
  const stroke = tone === 'gold' ? '#F2C84A' : '#8A5A12';
  const subtle = tone === 'gold' ? '#F7E3A8' : '#5E234E';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      className={`h-14 w-14 sm:h-16 sm:w-16 ${className}`}
      fill="none"
    >
      <circle cx="48" cy="48" r="42" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.6" />
      <circle
        cx="48"
        cy="48"
        r="35"
        stroke={subtle}
        strokeWidth="0.7"
        strokeDasharray="2 4"
        strokeOpacity="0.35"
      />
      <path
        d="M48 22 C54 33 56 42 48 56 C40 42 42 33 48 22 Z"
        stroke={stroke}
        strokeWidth="1.15"
        fill={stroke}
        fillOpacity="0.12"
      />
      <path
        d="M48 56 C39 50 32 42 29 33 C37 37 43 44 48 56 Z"
        stroke={stroke}
        strokeWidth="1"
        fill={stroke}
        fillOpacity="0.08"
      />
      <path
        d="M48 56 C57 50 64 42 67 33 C59 37 53 44 48 56 Z"
        stroke={stroke}
        strokeWidth="1"
        fill={stroke}
        fillOpacity="0.08"
      />
      <path d="M34 64 C41 68 55 68 62 64" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
      <circle cx="48" cy="41" r="2" fill={stroke} />
    </svg>
  );
};

interface WeddingLeafFrameProps {
  children: React.ReactNode;
  variant?: 'ivory' | 'plum';
  side?: 'left' | 'right' | 'single';
  folioNumber?: string;
  runningHeader?: string;
  teluguRunningHeader?: string;
  className?: string;
}

/**
 * Editorial A4 book leaf in warm ivory or imperial plum velvet with 1px gold hairline framing,
 * restrained running header, scrollable body, and folio footer.
 */
export const WeddingLeafFrame: React.FC<WeddingLeafFrameProps> = ({
  children,
  variant = 'ivory',
  side = 'single',
  folioNumber,
  runningHeader,
  teluguRunningHeader,
  className = '',
}) => {
  const isPlum = variant === 'plum';
  const sideShadow =
    side === 'left'
      ? 'lg:book-leaf-left'
      : side === 'right'
        ? 'lg:book-leaf-right'
        : '';

  return (
    <div
      className={`relative flex h-full min-h-0 flex-col justify-between overflow-hidden ${
        isPlum ? 'editorial-cover-plum text-[#FAF4EE]' : 'editorial-paper text-[#220D1D]'
      } ${sideShadow} ${className}`}
    >
      {/* Subtle 1px warm gold hairline page border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[2px] border ${
          isPlum ? 'border-[#D4AF37]/34' : 'border-[#D4AF37]/40'
        }`}
      />

      {/* Leaf Inner Content */}
      <div className="relative z-10 flex h-full min-h-0 flex-col justify-between px-5 py-4 sm:px-7 sm:py-5">
        {(runningHeader || teluguRunningHeader) && (
          <div
            className={`mb-2 shrink-0 flex items-baseline justify-between gap-2 border-b pb-1.5 ${
              isPlum ? 'border-[#D4AF37]/24' : 'border-[#D4AF37]/32'
            }`}
          >
            <span
              className={`font-sans-editorial text-[9.5px] sm:text-[10px] font-semibold tracking-[0.15em] uppercase ${
                isPlum ? 'text-[#F7E3A8]' : 'text-[#7D4F0C]'
              }`}
            >
              {runningHeader}
            </span>
            {teluguRunningHeader && (
              <span
                className={`font-telugu text-[11px] sm:text-[12px] font-medium ${
                  isPlum ? 'text-[#FAF4EE]/82' : 'text-[#5E234E]'
                }`}
              >
                {teluguRunningHeader}
              </span>
            )}
          </div>
        )}

        <div
          data-testid="leaf-scroll-body"
          className="flex-1 min-h-0 overflow-y-auto book-leaf-scroll"
        >
          {children}
        </div>

        {folioNumber && (
          <div
            className={`mt-2 shrink-0 flex items-center justify-between border-t pt-1.5 ${
              isPlum
                ? 'border-[#D4AF37]/24 text-[#F7E3A8]/80'
                : 'border-[#D4AF37]/32 text-[#5E234E]/80'
            }`}
          >
            <span className="font-telugu text-[10.5px] sm:text-[11.5px]">
              సాయికృష్ణ గ్రాఫిక్స్ · హిరమండలం
            </span>
            <span className="font-sans-editorial text-[10px] font-medium tracking-[0.12em] uppercase tabular-nums">
              {folioNumber}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
