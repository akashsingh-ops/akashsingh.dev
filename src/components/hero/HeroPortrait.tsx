import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroPortraitProps {
  onOpenTerminal?: () => void;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px] aspect-[4/5] mx-auto flex items-center justify-center select-none">
      
      {/* 1. Large Soft Radial Coral Glow (Behind Person) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0.8, scale: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 -m-8 sm:-m-12 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 42%, rgba(255, 107, 83, 0.18) 0%, rgba(226, 91, 69, 0.08) 42%, rgba(15, 22, 30, 0) 72%)',
          filter: 'blur(36px)',
        }}
      />

      {/* 2. Large Thin Elliptical Halo Ring */}
      <div className="absolute -inset-4 sm:-inset-6 rounded-full border border-[#E25B45]/15 pointer-events-none" />

      {/* 3. Subtle Location Coordinates (Top-Right of Portrait) */}
      <div className="absolute -top-6 right-1 sm:right-2 font-mono text-[10px] sm:text-[11px] text-[#7E8994] tracking-widest pointer-events-none">
        [ 27.1767° N, 78.0081° E ]
      </div>

      {/* 4. Portrait Container with Strict Overflow Hidden */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#151E27] via-[#121922] to-[#0F161E] border border-white/8 shadow-2xl flex flex-col items-center justify-end"
      >
        {/* Abstract Inner Lighting Atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 25%, rgba(255, 107, 83, 0.14), transparent 65%)',
          }}
        />

        {/* Subtle Background Structural Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="portrait-grid-refined" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#portrait-grid-refined)" />
        </svg>

        {/* High-Fidelity Silhouette / Portrait Graphic representing a Software Engineer */}
        <div className="relative w-full h-full flex flex-col items-center justify-end z-10 pt-6 px-4 pb-0">
          {/* Subtle Ambient Backlight Accent */}
          <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#FF6B53]/15 blur-2xl absolute top-8 pointer-events-none" />

          {/* Clean Vector Silhouette naturally ending at bottom */}
          <svg
            viewBox="0 0 280 330"
            className="w-full max-w-[250px] sm:max-w-[280px] h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)] translate-y-1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Ambient Rim Light */}
            <circle cx="140" cy="110" r="54" fill="url(#headGlowRefined)" opacity="0.35" />

            {/* Torso / Shoulders in Dark Editorial Clothing */}
            <path
              d="M32 330 C38 255, 72 205, 104 188 L116 216 C122 222, 158 222, 164 216 L176 188 C208 205, 242 255, 248 330 Z"
              fill="#101720"
              stroke="#1B2630"
              strokeWidth="1.5"
            />
            
            {/* Jacket Collar / Lapel Lines */}
            <path
              d="M104 188 L140 238 L176 188"
              stroke="#253341"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M124 216 L140 268 L156 216"
              fill="#0F161E"
              stroke="#E25B45"
              strokeWidth="1"
              strokeOpacity="0.45"
            />

            {/* Neck */}
            <path
              d="M118 152 C118 178, 162 178, 162 152 L162 136 L118 136 Z"
              fill="#D8C2B2"
            />
            {/* Jaw Shadow */}
            <path
              d="M120 140 Q140 160 160 140 Z"
              fill="#BFA694"
              opacity="0.6"
            />

            {/* Head Silhouette */}
            <ellipse cx="140" cy="106" rx="42" ry="46" fill="#E6D3C5" />

            {/* Modern Clean Hair Styling */}
            <path
              d="M96 100 C95 62, 122 42, 140 42 C168 42, 186 60, 184 98 C178 86, 168 76, 140 76 C118 76, 104 84, 96 100 Z"
              fill="#151A21"
            />
            <path
              d="M96 100 C94 118, 98 128, 101 132 C104 113, 106 98, 114 88 Z"
              fill="#151A21"
            />
            <path
              d="M184 98 C186 116, 182 126, 179 132 C176 113, 174 98, 166 88 Z"
              fill="#151A21"
            />

            {/* Minimal Eyewear (Software Engineer Detail) */}
            <path
              d="M110 102 H134 M146 102 H170 M134 102 Q140 100 146 102"
              stroke="#1F2937"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="110" y="94" width="24" height="16" rx="3" stroke="#2D3748" strokeWidth="1.5" fill="none" opacity="0.85" />
            <rect x="146" y="94" width="24" height="16" rx="3" stroke="#2D3748" strokeWidth="1.5" fill="none" opacity="0.85" />

            {/* Gradients */}
            <defs>
              <radialGradient id="headGlowRefined" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FF6B53" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#FF6B53" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* 5. Refined Bottom Portrait Caption (Integrated Inside Container) */}
        <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 sm:px-4 rounded-xl bg-[#0F161E]/85 backdrop-blur-md border border-white/6 flex items-center justify-between z-20">
          <span className="text-[#FFFFFF] font-semibold text-[11px] sm:text-xs tracking-wide">
            AKASH SINGH
          </span>
          <span className="w-1 h-1 rounded-full bg-[#FF6B53]" />
          <span className="text-[10px] sm:text-[11px] font-mono text-[#7E8994]">
            Backend & Systems
          </span>
        </div>
      </motion.div>

    </div>
  );
};

