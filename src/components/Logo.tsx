import React from "react";

interface LogoProps {
  variant?: "full" | "horizontal" | "emblem";
  className?: string;
  size?: number;
}

export default function Logo({
  variant = "horizontal",
  className = "",
  size = 48,
}: LogoProps) {
  // SVG Emblem components
  const renderEmblem = (emblemSize: number) => (
    <svg
      width={emblemSize}
      height={emblemSize}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block"
      aria-label="SRKCC Emblem"
    >
      {/* Outer base white circle */}
      <circle cx="100" cy="100" r="96" fill="white" stroke="#1e3a8a" strokeWidth="2" />
      
      {/* Open Book (Navy Blue - #1e3a8a) */}
      <path
        d="M50 145 C75 140 100 148 100 148 C100 148 125 140 150 145 V75 C125 70 100 78 100 78 C100 78 75 70 50 75 Z"
        fill="none"
        stroke="#1a365d"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central binding line or spine of the book */}
      <line x1="100" y1="78" x2="100" y2="148" stroke="#1a365d" strokeWidth="6" strokeLinecap="round" />

      {/* Pages lines (inner styling of the book) */}
      <path d="M58 88 C72 85 86 91 92 92" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />
      <path d="M58 103 C72 100 86 106 92 107" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />
      <path d="M58 118 C72 115 86 121 92 122" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />
      
      <path d="M142 88 C128 85 114 91 108 92" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />
      <path d="M142 103 C128 100 114 106 108 107" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />
      <path d="M142 118 C128 115 114 121 108 122" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" />

      {/* Torch Holder (Navy Blue - #1e3a8a) */}
      {/* Base handle rising out of book pages */}
      <path
        d="M93 115 L90 70 C90 70 95 62 100 62 C105 62 110 70 110 70 L107 115 Z"
        fill="#1a365d"
      />
      {/* Torch details */}
      <circle cx="100" cy="72" r="8" fill="#d97706" />

      {/* Gold Spiral Arrow wrapping the torch (Gold - #f59e0b / #d97706) */}
      <path
        d="M82 105 C85 92 115 88 112 75 C110 65 92 56 122 45"
        stroke="#d97706"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Arrowhead */}
      <path d="M116 43 L124 44 L123 52" fill="#d97706" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />

      {/* Gold Flame (Amber / Orange) */}
      <path
        d="M100 25 C112 40 120 48 110 58 C100 65 90 58 100 58 C110 58 106 50 100 48 C94 46 92 40 100 25 Z"
        fill="#f59e0b"
      />
      <path
        d="M100 32 C106 42 112 47 106 53 C101 58 95 53 100 53 C105 53 102 48 100 46 C96 44 95 40 100 32 Z"
        fill="#f97316"
      />

      {/* Gold Star inside the Flame */}
      <path
        d="M100 40 L101.5 43.5 L105 44 L102.5 46.5 L103 50 L100 48.2 L97 50 L97.5 46.5 L95 44 L98.5 43.5 Z"
        fill="#ffffff"
      />
    </svg>
  );

  if (variant === "emblem") {
    return <div className={`flex items-center justify-center ${className}`}>{renderEmblem(size)}</div>;
  }

  if (variant === "horizontal") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {renderEmblem(size)}
        <div className="flex flex-col select-none">
          <span className="font-sans font-extrabold tracking-tight text-xl text-slate-900 leading-none">
            SRKCC
          </span>
          <span className="font-serif font-bold text-sm text-amber-600 tracking-wide uppercase leading-tight mt-0.5">
            SHREE R.K. COACHING CENTRE
          </span>
          <span className="font-sans text-[10px] text-slate-500 font-medium tracking-wider italic leading-none mt-0.5">
            Empowering Minds, Shaping Futures
          </span>
        </div>
      </div>
    );
  }

  // variant === "full" (vertical block layout)
  return (
    <div className={`flex flex-col items-center text-center p-4 ${className}`}>
      <div className="mb-3 transition-transform duration-300 hover:scale-105">
        {renderEmblem(size)}
      </div>
      <h2 className="font-sans font-black tracking-tight text-3xl text-slate-900 leading-none">
        SRKCC
      </h2>
      <h1 className="font-serif font-black text-xl md:text-2xl text-amber-600 tracking-wide mt-1.5 uppercase">
        SHREE R.K. COACHING CENTRE
      </h1>
      <p className="font-sans font-semibold text-sm text-slate-500 tracking-widest italic mt-1 uppercase">
        Empowering Minds, Shaping Futures
      </p>
    </div>
  );
}
