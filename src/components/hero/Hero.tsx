import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { RESUME_URL } from '../../data/profile';
import { HeroPortrait } from './HeroPortrait';

interface HeroProps {
  onOpenTerminal: () => void;
}

const customEase = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Gentle scroll transformation on hero
  const heroY = useTransform(scrollY, [0, 600], [0, -40]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.75]);

  return (
    <motion.section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-6 sm:pb-8 overflow-hidden bg-[#0F161E]"
      style={
        shouldReduceMotion
          ? {}
          : {
              y: heroY,
              opacity: heroOpacity,
            }
      }
    >
      {/* Background Soft Atmospheric Glow (Non-distracting) */}
      <div className="absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-[#FF6B53]/[0.06] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-[320px] h-[320px] bg-[#E25B45]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      {/* Deliberate Geometric Graphic Marks: Subtle Coral < and > */}
      <div className="absolute top-1/3 -left-2 sm:left-4 select-none pointer-events-none opacity-25">
        <svg width="44" height="68" viewBox="0 0 44 68" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 4L6 34L40 64" stroke="#E25B45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="absolute top-1/3 -right-2 sm:right-4 select-none pointer-events-none opacity-20">
        <svg width="44" height="68" viewBox="0 0 44 68" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4L38 34L4 64" stroke="#E25B45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ========================================================================= */}
          {/* LEFT CONTENT AREA: 56-58% */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 z-10 order-2 lg:order-1">
            
            {/* 1. Intro: Hello. + Thin Coral Horizontal Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: customEase, delay: 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="text-sm sm:text-base font-semibold text-[#FFFFFF] tracking-wide">
                Hello.
              </span>
              <div className="h-[2px] w-10 sm:w-12 bg-[#FF6B53] rounded-full" />
            </motion.div>

            {/* 2. Main Identity Hierarchy: Name & Dominant Job Title */}
            <div className="space-y-2 sm:space-y-2.5">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: customEase, delay: 0.2 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#C3CBD3] tracking-tight"
              >
                I'm Akash Singh
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: customEase, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#FFFFFF] tracking-tight leading-[1.08]"
              >
                Backend Software Engineer<span className="text-[#FF6B53]">.</span>
              </motion.h1>
            </div>

            {/* 3. Understated Personal Brand Meta Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: customEase, delay: 0.4 }}
              className="font-mono text-[11px] sm:text-xs text-[#7E8994] tracking-wider uppercase"
            >
              BASED IN INDIA · BACKEND · SYSTEMS · DATA
            </motion.div>

            {/* 4. Short Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: customEase, delay: 0.5 }}
              className="text-base sm:text-lg lg:text-xl text-[#C3CBD3] max-w-xl leading-relaxed font-normal"
            >
              I build backend systems, optimize how they work, and turn real problems into useful products.
            </motion.p>

            {/* 5. CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: customEase, delay: 0.6 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
            >
              {/* Primary CTA: Solid Coral */}
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6B53] hover:bg-[#FF7A63] text-[#0F161E] font-bold text-sm tracking-wide transition-all duration-200 shadow-md shadow-[#FF6B53]/15 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {/* Secondary CTA: Dark surface with subtle terracotta border */}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Akash Singh's resume — opens in a new tab"
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F161E]/60 hover:bg-white/[0.04] text-[#FFFFFF] border border-[#E25B45]/40 hover:border-[#FF6B53] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-[#C3CBD3] group-hover:text-[#FF6B53] transition-colors" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#7E8994] group-hover:text-[#FF6B53] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT PORTRAIT AREA: 42-44% */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end z-10 order-1 lg:order-2">
            <HeroPortrait onOpenTerminal={onOpenTerminal} />
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM SCROLL INDICATOR: SCROLL TO EXPLORE */}
      {/* ========================================================================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-7xl mx-auto px-6 sm:px-8 w-full pt-4 flex items-center justify-start text-xs font-mono text-[#7E8994]"
      >
        <div className="flex items-center gap-3">
          <div className="relative w-10 sm:w-12 h-[1px] bg-white/10 overflow-hidden">
            <motion.div
              animate={{
                width: ['16px', '32px', '16px'],
                x: [0, 8, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-y-0 left-0 bg-[#FF6B53]"
            />
          </div>
          <span className="tracking-widest uppercase text-[10px] sm:text-xs text-[#7E8994]">
            SCROLL TO EXPLORE
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
};
