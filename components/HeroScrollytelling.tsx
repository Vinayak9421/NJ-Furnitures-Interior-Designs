"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Sparkles,
  ArrowDown,
  Play,
  ShieldCheck,
  Lamp,
  Award,
  CheckCircle2,
  Box,
} from "lucide-react";
import { FurnitureCollection } from "@/data/furniture";

interface HeroScrollytellingProps {
  collection: FurnitureCollection;
  homeRevealed: boolean;
  onRevealHome: () => void;
  onOpenBuyNow?: () => void;
  onLoadProgress?: (pct: number) => void;
  onReady?: () => void;
}

export const HeroScrollytelling: React.FC<HeroScrollytellingProps> = ({
  collection,
  homeRevealed,
  onRevealHome,
  onLoadProgress,
  onReady,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const autoPlayRafRef = useRef<number | null>(null);
  const drawRafRef = useRef<number | null>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const totalFrames = collection.totalFrames || 250;

  const frameRef = useRef(1);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const touchStartY = useRef(0);

  const getFrameSrc = useCallback(
    (index: number) => {
      const paddedIndex = String(index).padStart(3, "0");
      return `${collection.framesPath}/ezgif-frame-${paddedIndex}.${collection.frameExtension}`;
    },
    [collection.framesPath, collection.frameExtension]
  );

  // Measure and cache canvas dimensions on mount & resize (avoids layout thrashing per frame)
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvasSizeRef.current = { width: rect.width, height: rect.height };
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Draw a specific frame onto canvas using cached dimensions
  const drawFrameImmediate = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const safeIndex = Math.max(1, Math.min(totalFrames, Math.round(frameIndex)));
      const img = imagesRef.current[safeIndex - 1];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      let { width, height } = canvasSizeRef.current;
      if (width === 0 || height === 0) {
        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvasSizeRef.current = { width, height };
      }
      if (width === 0 || height === 0) return;

      const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const ratio = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const drawWidth = img.naturalWidth * ratio;
      const drawHeight = img.naturalHeight * ratio;
      const centerShiftX = (width - drawWidth) / 2;
      const centerShiftY = (height - drawHeight) / 2;

      ctx.drawImage(
        img,
        0,
        0,
        img.naturalWidth,
        img.naturalHeight,
        centerShiftX,
        centerShiftY,
        drawWidth,
        drawHeight
      );
      ctx.restore();
    },
    [totalFrames]
  );

  // Coalesce rapid frame draws into a single animation frame
  const renderFrame = useCallback(
    (frameIndex: number) => {
      if (drawRafRef.current !== null) {
        cancelAnimationFrame(drawRafRef.current);
      }
      drawRafRef.current = requestAnimationFrame(() => {
        drawRafRef.current = null;
        drawFrameImmediate(frameIndex);
      });
    },
    [drawFrameImmediate]
  );

  // Concurrency-limited wave preloader (prevents 250 concurrent requests from stalling LCP & INP)
  useEffect(() => {
    let isCancelled = false;
    const images: HTMLImageElement[] = new Array(totalFrames);
    imagesRef.current = images;

    let loadedCount = 0;
    let lastReportedStep = -1;
    let markedLoaded = false;
    let markedReady = false;
    let nextQueueIdx = 2;

    const handleFrameSettled = (frameIdx: number) => {
      if (isCancelled) return;
      loadedCount++;
      const pct = Math.round((loadedCount / totalFrames) * 100);
      const step = Math.floor(pct / 5) * 5;

      if (step > lastReportedStep || pct === 100) {
        lastReportedStep = step;
        setLoadProgress(pct);
        onLoadProgress?.(pct);
      }

      if (frameIdx === 1 && !markedLoaded) {
        markedLoaded = true;
        setIsLoaded(true);
        drawFrameImmediate(1);
      }

      if (loadedCount >= Math.min(12, totalFrames) && !markedReady) {
        markedReady = true;
        if (!markedLoaded) {
          markedLoaded = true;
          setIsLoaded(true);
        }
        onReady?.();
      }
    };

    const loadSingleFrame = (frameIdx: number, onDone?: () => void) => {
      if (isCancelled) return;
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameSrc(frameIdx);
      images[frameIdx - 1] = img;

      const finish = () => {
        handleFrameSettled(frameIdx);
        onDone?.();
      };
      img.onload = finish;
      img.onerror = finish;
    };

    const spawnWorker = () => {
      if (isCancelled || nextQueueIdx > totalFrames) return;
      const idx = nextQueueIdx++;
      loadSingleFrame(idx, spawnWorker);
    };

    // Load Frame 1 first at highest priority, then launch 8 concurrent wave workers
    loadSingleFrame(1, () => {
      const CONCURRENCY = 8;
      for (let w = 0; w < CONCURRENCY; w++) {
        spawnWorker();
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, getFrameSrc, onLoadProgress, onReady, drawFrameImmediate]);

  // Initial draw once loaded & redraw on resize
  useEffect(() => {
    if (isLoaded) {
      renderFrame(frameRef.current);
    }
  }, [isLoaded, renderFrame]);

  useEffect(() => {
    const handleResize = () => {
      renderFrame(frameRef.current);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [renderFrame]);

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRafRef.current !== null) {
      cancelAnimationFrame(autoPlayRafRef.current);
      autoPlayRafRef.current = null;
    }
    setIsAutoPlaying(false);
  }, []);

  const handlePlayReveal = useCallback(() => {
    if (frameRef.current >= totalFrames) {
      setIsCompleted(true);
      return;
    }
    setIsAutoPlaying(true);

    const stepFrame = () => {
      if (frameRef.current < totalFrames) {
        const next = Math.min(totalFrames, frameRef.current + 3);
        frameRef.current = next;
        setCurrentFrame(next);
        drawFrameImmediate(next);

        if (next >= totalFrames) {
          setIsCompleted(true);
          setIsAutoPlaying(false);
          autoPlayRafRef.current = null;
          return;
        }
        autoPlayRafRef.current = requestAnimationFrame(stepFrame);
      } else {
        setIsCompleted(true);
        setIsAutoPlaying(false);
        autoPlayRafRef.current = null;
      }
    };

    autoPlayRafRef.current = requestAnimationFrame(stepFrame);
  }, [totalFrames, drawFrameImmediate]);

  useEffect(() => {
    return () => {
      if (autoPlayRafRef.current !== null) cancelAnimationFrame(autoPlayRafRef.current);
      if (drawRafRef.current !== null) cancelAnimationFrame(drawRafRef.current);
    };
  }, []);

  // Scroll lock & Wheel Interception
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const isAtHero = window.scrollY <= 10;

      if (isAtHero) {
        if (e.deltaY > 0) {
          stopAutoPlay();
          if (frameRef.current < totalFrames) {
            e.preventDefault();
            const step = Math.max(1, Math.min(5, Math.round(Math.abs(e.deltaY) / 25)));
            const next = Math.min(totalFrames, frameRef.current + step);
            frameRef.current = next;
            setCurrentFrame(next);
            renderFrame(next);

            if (next >= totalFrames) {
              setIsCompleted(true);
            }
          } else if (!homeRevealed) {
            e.preventDefault();
            setIsCompleted(true);
          } else {
            setIsCompleted(true);
          }
        } else if (e.deltaY < 0) {
          stopAutoPlay();
          if (frameRef.current > 1) {
            e.preventDefault();
            const step = Math.max(1, Math.min(5, Math.round(Math.abs(e.deltaY) / 25)));
            const prev = Math.max(1, frameRef.current - step);
            frameRef.current = prev;
            setCurrentFrame(prev);
            renderFrame(prev);

            if (prev < totalFrames) {
              setIsCompleted(false);
            }
          }
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [totalFrames, renderFrame, homeRevealed, stopAutoPlay]);

  // Touch handlers for mobile devices
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartY.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (window.scrollY <= 10 && e.touches.length === 1) {
        const currentY = e.touches[0].clientY;
        const deltaY = touchStartY.current - currentY;

        if (deltaY > 0) {
          stopAutoPlay();
          if (frameRef.current < totalFrames) {
            e.preventDefault();
            const step = Math.max(1, Math.min(4, Math.round(deltaY / 15)));
            const next = Math.min(totalFrames, frameRef.current + step);
            frameRef.current = next;
            setCurrentFrame(next);
            renderFrame(next);
            touchStartY.current = currentY;

            if (next >= totalFrames) {
              setIsCompleted(true);
            }
          } else if (!homeRevealed) {
            e.preventDefault();
            setIsCompleted(true);
          }
        } else if (deltaY < 0) {
          stopAutoPlay();
          if (frameRef.current > 1) {
            e.preventDefault();
            const step = Math.max(1, Math.min(4, Math.round(-deltaY / 15)));
            const prev = Math.max(1, frameRef.current - step);
            frameRef.current = prev;
            setCurrentFrame(prev);
            renderFrame(prev);
            touchStartY.current = currentY;

            if (prev < totalFrames) {
              setIsCompleted(false);
            }
          }
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [totalFrames, renderFrame, homeRevealed, stopAutoPlay]);

  const progressPercent = Math.round((currentFrame / totalFrames) * 100);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[calc(100vh-88px)] sm:h-[calc(100vh-92px)] min-h-[460px] sm:min-h-[540px] mt-[88px] sm:mt-[92px] bg-[#faf9f6] select-none overflow-hidden"
    >
      {/* Immediate Priority LCP Poster behind Canvas (ensures instant visual paint) */}
      <img
        src={getFrameSrc(1)}
        alt="NJ Furniture Readymade Pure Timber Mandir Preview"
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover z-[5] pointer-events-none"
      />

      {/* Edge-to-Edge Hardware-Accelerated 3D Mandir Canvas */}
      <canvas
        ref={canvasRef}
        className={`relative w-full h-full object-cover transition-opacity duration-300 z-10 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle Ambient Vignette when animation completes for crisp button contrast */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 z-10 ${
          isCompleted
            ? "bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-100"
            : "opacity-0"
        }`}
      />

      {/* Flashy Small Golden Feature Cards on Left & Right Flanks (Outside Central Mandir) */}
      <AnimatePresence>
        {isCompleted && (
          <>
            {/* Mobile Top Compact Golden Feature Chips */}
            <div className="flex md:hidden flex-wrap justify-center gap-1.5 absolute top-3 inset-x-3 z-20 pointer-events-none">
              {[
                { icon: ShieldCheck, title: "Seasoned Teak" },
                { icon: CheckCircle2, title: "Readymade Unit" },
                { icon: Lamp, title: "3000K Aura" },
                { icon: Award, title: "Brass Fittings" },
              ].map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                    className="golden-shiny-box shiny-sheen rounded-full px-2.5 py-1 border border-[#fff5cf]/85 text-[#1b1206] flex items-center gap-1 shadow-md"
                  >
                    <Icon className="w-3 h-3 shrink-0 text-[#3d2817]" />
                    <span className="font-outfit text-[10px] font-extrabold uppercase tracking-wide">
                      {feat.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Left Side Feature Cards */}
            <div className="hidden md:flex flex-col justify-center gap-3 absolute left-4 lg:left-7 top-[12%] bottom-[22%] z-20 w-[175px] lg:w-[205px] pointer-events-none">
              {[
                {
                  icon: ShieldCheck,
                  title: "Seasoned Teak",
                  desc: "100% solid termite-safe hardwood frame",
                  delay: 0.12,
                },
                {
                  icon: Sparkles,
                  title: "Hand-Carved Art",
                  desc: "Peacock doors & traditional shikhara",
                  delay: 0.24,
                },
                {
                  icon: Box,
                  title: "Prasad Drawers",
                  desc: "Dual concealed storage & diya tray",
                  delay: 0.36,
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, x: -24, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.45, delay: feat.delay, ease: "easeOut" }}
                    className="golden-shiny-box shiny-sheen pointer-events-auto rounded-xl px-3 py-2.5 border border-[#fff5cf]/85 shadow-[0_8px_24px_rgba(182,137,56,0.45)] text-[#1b1206]"
                  >
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-[#3d2817]" />
                      <span className="font-outfit text-[11px] font-extrabold uppercase tracking-wider leading-tight">
                        {feat.title}
                      </span>
                    </div>
                    <p className="font-sans text-[10px] font-medium text-[#2b1d0c]/85 leading-snug">
                      {feat.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Side Feature Cards */}
            <div className="hidden md:flex flex-col justify-center gap-3 absolute right-4 lg:right-7 top-[12%] bottom-[22%] z-20 w-[175px] lg:w-[205px] pointer-events-none">
              {[
                {
                  icon: CheckCircle2,
                  title: "Readymade Unit",
                  desc: "Zero waiting time • Ready to dispatch",
                  delay: 0.16,
                },
                {
                  icon: Lamp,
                  title: "3000K Aura Glow",
                  desc: "Warm backlit sanctum illumination",
                  delay: 0.28,
                },
                {
                  icon: Award,
                  title: "Brass Fittings",
                  desc: "Authentic solid brass knobs & bells",
                  delay: 0.4,
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, x: 24, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.45, delay: feat.delay, ease: "easeOut" }}
                    className="golden-shiny-box shiny-sheen pointer-events-auto rounded-xl px-3 py-2.5 border border-[#fff5cf]/85 shadow-[0_8px_24px_rgba(182,137,56,0.45)] text-[#1b1206]"
                  >
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-[#3d2817]" />
                      <span className="font-outfit text-[11px] font-extrabold uppercase tracking-wider leading-tight">
                        {feat.title}
                      </span>
                    </div>
                    <p className="font-sans text-[10px] font-medium text-[#2b1d0c]/85 leading-snug">
                      {feat.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Lightweight Loading Indicator (only if Frame 1 itself hasn't painted yet) */}
      {!isLoaded && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface/80 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <Compass className="w-5 h-5 text-amber-800 animate-spin" />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Rendering Sacred Mandir Stage
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-secondary font-mono">
            {loadProgress}% PRELOADED
          </span>
        </div>
      )}

      {/* Subtle Hairline Progress Indicator at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
        <div
          className="h-full bg-gradient-to-r from-[#b68938] via-[#fcf6ba] to-[#aa771c] transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Bottom Interactive Overlay */}
      <div className="absolute bottom-8 inset-x-0 px-4 mx-auto w-full max-w-2xl z-20 flex flex-col items-center justify-end pointer-events-none">
        <AnimatePresence mode="wait">
          {!isCompleted ? (
            <motion.div
              key="scrolling-prompt"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-3 pointer-events-auto"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wider shadow-lg border border-white/15">
                <span>Scroll to render Mandir unveil</span>
                <span className="font-mono text-[10px] text-[#f6e29c]">
                  ({progressPercent}%)
                </span>
              </div>

              {!isAutoPlaying && (
                <button
                  type="button"
                  onClick={handlePlayReveal}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#c8a97e]/90 hover:bg-[#f6e29c] text-[#1b1408] text-[11px] font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Auto Reveal</span>
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="completed-launch-cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-3.5 text-center pointer-events-auto"
            >
              {/* 1. First: Shiny Textbox stating "Newest Launch" */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="shiny-sheen px-6 py-2.5 rounded-full bg-gradient-to-r from-[#1f1912]/95 via-[#382b18]/95 to-[#1f1912]/95 backdrop-blur-xl border border-[#f6e29c]/60 shadow-[0_8px_30px_rgba(200,169,126,0.35)] flex items-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-[#f6e29c] animate-pulse shrink-0" />
                <span className="font-outfit text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#fcf6ba]">
                  Newest Launch
                </span>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#c8a97e]" />
                <span className="hidden sm:inline font-sans text-[11px] tracking-[0.08em] text-[#e7dfce] font-medium">
                  Readymade Hand-Carved Pure Timber Mandir
                </span>
              </motion.div>

              {/* 2. Then: CLICK TO REVEAL HOME PAGE button in a GOLDEN SHINY BOX */}
              <motion.button
                type="button"
                onClick={onRevealHome}
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="golden-shiny-box shiny-sheen group relative px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl border-2 border-[#fff5cf]/80 text-[#1b1206] font-outfit text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.2em] flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-all"
              >
                <span>CLICK TO REVEAL HOME PAGE</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
