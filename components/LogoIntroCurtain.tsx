"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Sparkles } from "lucide-react";

interface LogoIntroCurtainProps {
  loadProgress: number;
  assetsReady: boolean;
  skipOnHash?: boolean;
  onIntroComplete?: () => void;
}

export const LogoIntroCurtain: React.FC<LogoIntroCurtainProps> = ({
  loadProgress,
  assetsReady,
  skipOnHash = false,
  onIntroComplete,
}) => {
  const [visible, setVisible] = useState(!skipOnHash);
  const [minAnimDone, setMinAnimDone] = useState(false);

  const isShown = visible && !skipOnHash;

  // Minimum reveal animation duration so the logo reveal feels crisp without hurting LCP
  useEffect(() => {
    if (!isShown) return;
    const minTimer = setTimeout(() => {
      setMinAnimDone(true);
    }, 900);

    // Hard safety cap so slow networks never stall the visitor
    const maxTimer = setTimeout(() => {
      setVisible(false);
      onIntroComplete?.();
    }, 2100);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [isShown, onIntroComplete]);

  // Lock background page scroll while intro curtain is active
  useEffect(() => {
    if (!isShown) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isShown]);

  // Dismiss once both the logo reveal & assets are ready
  useEffect(() => {
    if (isShown && minAnimDone && assetsReady) {
      const fadeTimer = setTimeout(() => {
        setVisible(false);
        onIntroComplete?.();
      }, 220);
      return () => clearTimeout(fadeTimer);
    }
  }, [isShown, minAnimDone, assetsReady, onIntroComplete]);

  const displayPct = Math.max(
    minAnimDone ? 100 : 12,
    Math.min(100, loadProgress || 15)
  );

  return (
    <AnimatePresence>
      {isShown && (
        <motion.div
          key="nj-logo-intro-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-gradient-to-br from-[#faf9f6] via-[#f5efe4] to-[#ede3d2] text-[#1b1c1a] select-none overflow-hidden"
        >
          {/* Ambient Golden Radial Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0.35, 0.65, 0.45], scale: [0.9, 1.08, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[340px] sm:w-[480px] h-[340px] sm:h-[480px] rounded-full pointer-events-none blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(212,168,79,0.34) 0%, rgba(200,169,126,0.12) 55%, transparent 75%)",
            }}
          />

          {/* Center Logo Reveal Medallion */}
          <div className="relative flex flex-col items-center text-center z-10">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mb-7">
              {/* Outer Rotating Architectural Hairline Ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.6 },
                  scale: { duration: 0.9, ease: "easeOut" },
                  rotate: { duration: 16, repeat: Infinity, ease: "linear" },
                }}
                className="absolute inset-0 rounded-full border border-dashed border-[#c8a97e]/75"
              />

              {/* Inner Expanding Halo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0.7, 0.3], scale: [0.85, 1.15, 1.02] }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="absolute inset-2 rounded-full border border-[#d4a84f]/50"
              />

              {/* Golden Rimmed Logo Disc with Light Sweep */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="golden-shiny-box shiny-sheen p-1 rounded-full shadow-[0_16px_45px_rgba(140,98,35,0.28)]"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#1b1c1a] flex items-center justify-center border border-[#fff5cf]/70">
                  <Image
                    src="/NL-logo.png"
                    alt="NJ Furniture Emblem"
                    width={112}
                    height={112}
                    className="object-contain p-1.5"
                    priority
                  />
                </div>
              </motion.div>
            </div>

            {/* Brand Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#faf9f6]/80 border border-[#c8a97e]/50 mb-1">
                <Sparkles className="w-3 h-3 text-[#8c6223]" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#5a4332]">
                  Handcrafted Furniture &amp; Interiors
                </span>
              </div>

              <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.24em] text-[#1b1c1a]">
                NJ FURNITURE
              </h2>

              <p className="font-serif italic text-sm sm:text-base text-[#5a4332]">
                We Build Memories &bull; Renovating Homes to Remember
              </p>
            </motion.div>

            {/* Real-Time Preload Progress Track */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 w-56 sm:w-64 flex flex-col items-center gap-2"
            >
              <div className="w-full h-1 rounded-full bg-[#d8be98]/35 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8c6223] via-[#d4a84f] to-[#5a4332] transition-all duration-200 ease-out"
                  style={{ width: `${displayPct}%` }}
                />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#635e51]">
                Preparing 3D Experience &bull; {displayPct}%
              </span>
            </motion.div>
          </div>

          {/* Subtle Skip Button */}
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onIntroComplete?.();
            }}
            className="absolute bottom-6 right-6 px-3.5 py-1.5 rounded-full bg-[#faf9f6]/75 hover:bg-[#faf9f6] border border-[#b9b2a2]/45 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5a4332] transition-colors cursor-pointer z-10"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
