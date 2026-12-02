"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Hammer, Home, ArrowRight, HeartHandshake, Sofa, Users } from "lucide-react";

interface HomeWelcomeBannerProps {
  isRevealed?: boolean;
}

export const HomeWelcomeBanner: React.FC<HomeWelcomeBannerProps> = ({
  isRevealed = true,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isRevealed) {
      vid.play().catch(() => {
        // Autoplay ignored if blocked
      });
    } else {
      vid.pause();
    }
  }, [isRevealed]);

  return (
    <section
      id="home-welcome"
      className="scroll-mt-16 relative w-full min-h-[82vh] px-4 sm:px-6 lg:px-16 pt-8 pb-8 sm:pt-12 sm:pb-10 bg-[#faf9f6] text-[#1b1c1a] overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Bleed Storytelling Background Video (deferred until Home Page revealed) */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload={isRevealed ? "auto" : "none"}
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </video>

      {/* Ultra-Light Veil so Background Video Remains Crisp & Clear */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(250,249,246,0.28) 0%, rgba(250,249,246,0.12) 48%, rgba(250,249,246,0.42) 100%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-20 max-w-6xl mx-auto w-full flex-1 flex flex-col justify-between gap-6 sm:gap-10"
      >
        {/* Top Translucent Eyebrow Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf9f6]/45 backdrop-blur-sm border border-white/55 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-800/90" />
            <span className="font-sans text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#1b1c1a]/80">
              NJ Furniture &bull; Handcrafted Atelier
            </span>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-[#faf9f6]/45 backdrop-blur-sm border border-[#c8a97e]/55 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#5a4332]/90">
            Handmade &amp; Customisable
          </span>
        </div>

        {/* Middle Storytelling Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center my-auto">
          {/* Left Narrative Card — 100% Transparent */}
          <div className="lg:col-span-6 p-1 sm:p-3 bg-transparent border-0 shadow-none backdrop-blur-none space-y-3 sm:space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-[#1b1c1a] drop-shadow-[0_2px_14px_rgba(250,249,246,0.95)]">
              We Build{" "}
              <span className="text-[#784b1d]">
                Memories.
              </span>
            </h1>

            <p className="font-outfit text-sm sm:text-lg text-[#1b1c1a]/90 font-semibold leading-relaxed drop-shadow-[0_1px_10px_rgba(250,249,246,0.95)]">
              Handmade &amp; customisable for your preference &mdash; crafted to honour your family&apos;s warmth, rituals, and modern living aspirations.
            </p>

            <p className="font-sans text-xs sm:text-sm text-[#3d2817]/90 font-medium leading-relaxed drop-shadow-[0_1px_8px_rgba(250,249,246,0.95)]">
              Renovating homes to remember across custom sofas, modular kitchens, wardrobes, and readymade sacred mandirs.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#completed-projects"
                className="golden-shiny-box shiny-sheen px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-[#1b1206] font-sans text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.12em] flex items-center gap-2 transition-transform hover:scale-[1.03]"
              >
                <span>Completed Projects (47)</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#collection"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#faf9f6]/55 hover:bg-[#faf9f6]/80 text-[#1b1c1a] border border-white/70 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] transition-colors backdrop-blur-sm"
              >
                Explore Collection
              </a>
            </div>
          </div>

          {/* Right Lightweight Promise Pills (60% Transparent) */}
          <div className="lg:col-span-5 lg:col-start-8 grid grid-cols-1 gap-2.5 sm:gap-3">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6]/40 backdrop-blur-md border border-white/55 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#e7dfce]/75 border border-[#c8a97e]/50 flex items-center justify-center shrink-0 text-[#5a4332]">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-outfit text-xs font-bold uppercase tracking-wider text-[#1b1c1a]/90 mb-0.5">
                  We Build Memories
                </h3>
                <p className="text-[11px] sm:text-xs text-[#3d2817]/85 leading-snug">
                  Heirloom pieces crafted for celebrations, gatherings, and everyday comfort.
                </p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6]/40 backdrop-blur-md border border-white/55 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#e7dfce]/75 border border-[#c8a97e]/50 flex items-center justify-center shrink-0 text-[#5a4332]">
                <Hammer className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-outfit text-xs font-bold uppercase tracking-wider text-[#1b1c1a]/90 mb-0.5">
                  Handmade &amp; Customisable
                </h3>
                <p className="text-[11px] sm:text-xs text-[#3d2817]/85 leading-snug">
                  Tailored dimensions, fabrics &amp; wood finishes &mdash; alongside Readymade Mandirs.
                </p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6]/40 backdrop-blur-md border border-white/55 flex items-start gap-3 shadow-xs">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#e7dfce]/75 border border-[#c8a97e]/50 flex items-center justify-center shrink-0 text-[#5a4332]">
                <Home className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-outfit text-xs font-bold uppercase tracking-wider text-[#1b1c1a]/90 mb-0.5">
                  Renovating Homes to Remember
                </h3>
                <p className="text-[11px] sm:text-xs text-[#3d2817]/85 leading-snug">
                  Turnkey kitchens, wardrobes, fluted TV walls, and custom living seating.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 60% Transparent Milestone Flashcard Pill Bar */}
        <div className="w-full flex justify-center pt-2">
          <div className="w-full max-w-4xl rounded-full bg-[#faf9f6]/40 backdrop-blur-md border border-white/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_12px_36px_rgba(61,40,23,0.12)] px-3 sm:px-8 py-3 sm:py-4 grid grid-cols-3 gap-1.5 sm:gap-0 items-center">
            {/* Stat 1: 890+ Furniture Built */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3.5 sm:border-r sm:border-[#1b1c1a]/20 sm:pr-4 text-center sm:text-left">
              <Sofa className="w-5 h-5 sm:w-8 sm:h-8 text-[#9a6b32] stroke-[1.6] shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-outfit text-base sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#25221f]">
                  890+
                </span>
                <span className="font-sans text-[9px] sm:text-xs font-medium text-[#3d3731]">
                  Furniture Built
                </span>
              </div>
            </div>

            {/* Stat 2: 5232 Happy Clients */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3.5 border-x border-[#1b1c1a]/15 sm:border-l-0 sm:border-r sm:border-[#1b1c1a]/20 px-1 sm:px-4 text-center sm:text-left">
              <Users className="w-5 h-5 sm:w-8 sm:h-8 text-[#9a6b32] stroke-[1.6] shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-outfit text-base sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#25221f]">
                  5232
                </span>
                <span className="font-sans text-[9px] sm:text-xs font-medium text-[#3d3731]">
                  Happy Clients
                </span>
              </div>
            </div>

            {/* Stat 3: 43 Homes Renovated */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3.5 sm:pl-4 text-center sm:text-left">
              <Home className="w-5 h-5 sm:w-8 sm:h-8 text-[#9a6b32] stroke-[1.6] shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-outfit text-base sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#25221f]">
                  43
                </span>
                <span className="font-sans text-[9px] sm:text-xs font-medium text-[#3d3731]">
                  Homes Renovated
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
