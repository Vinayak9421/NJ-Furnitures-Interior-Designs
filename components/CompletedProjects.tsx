"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Maximize2,
  X,
  MoveHorizontal,
  Layers,
} from "lucide-react";
import {
  completedProjects,
  projectCategoryFilters,
  CompletedProjectItem,
  ProjectCategory,
} from "@/data/completedProjects";

interface CompletedProjectsProps {
  isActiveSection?: boolean;
}

export const CompletedProjects: React.FC<CompletedProjectsProps> = ({
  isActiveSection = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [isAutoMoving, setIsAutoMoving] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<CompletedProjectItem | null>(null);
  const [cardSpacing, setCardSpacing] = useState(295);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sliderRef = useRef<HTMLInputElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const pingPongDirRef = useRef(1);
  const dragLastXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const lastActiveIntRef = useRef(0);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return completedProjects;
    return completedProjects.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const itemCount = filteredItems.length;
  const useCircularWrap = itemCount >= 7;

  // Track viewport visibility so 60fps animation runs ONLY when visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Responsive spacing between holographic cards
  useEffect(() => {
    const updateSpacing = () => {
      if (window.innerWidth < 640) {
        setCardSpacing(175);
      } else if (window.innerWidth < 1024) {
        setCardSpacing(245);
      } else {
        setCardSpacing(295);
      }
    };
    updateSpacing();
    window.addEventListener("resize", updateSpacing, { passive: true });
    return () => window.removeEventListener("resize", updateSpacing);
  }, []);

  const normalizeOffset = useCallback(
    (val: number) => {
      if (itemCount <= 1) return 0;
      if (useCircularWrap) {
        return ((val % itemCount) + itemCount) % itemCount;
      }
      return Math.max(0, Math.min(itemCount - 1, val));
    },
    [itemCount, useCircularWrap]
  );

  // Imperatively apply 3D hologram transforms directly on DOM nodes (zero 60fps React re-renders)
  const applyTransformsToDom = useCallback(
    (currentOffset: number) => {
      for (let idx = 0; idx < itemCount; idx++) {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) continue;

        let diff = idx - currentOffset;
        if (useCircularWrap) {
          diff = ((diff % itemCount) + itemCount) % itemCount;
          if (diff > itemCount / 2) diff -= itemCount;
        }

        const absDiff = Math.abs(diff);
        const isVisible = absDiff <= 3.65;
        const isCenter = absDiff < 0.45;

        if (!isVisible) {
          if (cardEl.style.visibility !== "hidden") {
            cardEl.style.opacity = "0";
            cardEl.style.visibility = "hidden";
            cardEl.style.pointerEvents = "none";
          }
          continue;
        }

        const translateX = diff * cardSpacing;
        const translateZ = -absDiff * 145 + (isCenter ? 45 : 0);
        const rotateY = Math.max(-46, Math.min(46, diff * -18));
        const scale = Math.max(0.64, 1 - absDiff * 0.11);
        const opacity = Math.max(0.18, 1 - Math.max(0, absDiff - 1.2) * 0.34);
        const zIndex = Math.round(100 - absDiff * 10);

        cardEl.style.transform = `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(
          1
        )}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        cardEl.style.opacity = opacity.toFixed(3);
        cardEl.style.zIndex = String(zIndex);
        cardEl.style.visibility = "visible";
        cardEl.style.pointerEvents = "auto";

        const frameEl = frameRefs.current[idx];
        if (frameEl) {
          if (isCenter) {
            frameEl.style.borderColor = "#c8a97e";
            frameEl.style.boxShadow =
              "0 20px 45px rgba(140,98,35,0.28), 0 0 24px rgba(56,189,248,0.18)";
          } else {
            frameEl.style.borderColor = "rgba(185,178,162,0.6)";
            frameEl.style.boxShadow = "0 12px 28px rgba(61,40,23,0.14)";
          }
        }
      }

      if (sliderRef.current && itemCount > 1) {
        sliderRef.current.value = String(
          Math.min(itemCount - 1, Math.max(0, currentOffset))
        );
      }

      const rounded = itemCount === 0 ? 0 : ((Math.round(currentOffset) % itemCount) + itemCount) % itemCount;
      if (counterRef.current) {
        counterRef.current.textContent = `${String(rounded + 1).padStart(2, "0")} / ${String(
          itemCount
        ).padStart(2, "0")}`;
      }

      if (rounded !== lastActiveIntRef.current) {
        lastActiveIntRef.current = rounded;
        setActiveIndex(rounded);
      }
    },
    [itemCount, useCircularWrap, cardSpacing]
  );

  // Reset offset smoothly when category or spacing changes
  useEffect(() => {
    offsetRef.current = 0;
    velocityRef.current = 0;
    pingPongDirRef.current = 1;
    lastActiveIntRef.current = 0;
    applyTransformsToDom(0);
  }, [selectedCategory, applyTransformsToDom]);

  const handleSelectCategory = (cat: "All" | ProjectCategory) => {
    offsetRef.current = 0;
    velocityRef.current = 0;
    pingPongDirRef.current = 1;
    lastActiveIntRef.current = 0;
    setActiveIndex(0);
    setSelectedCategory(cat);
  };

  // Continuous horizontal 3D hologram motion (runs ONLY when section is revealed & visible)
  useEffect(() => {
    if (!isActiveSection || !isInViewport || itemCount <= 1) {
      return;
    }

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDragging) {
        if (Math.abs(velocityRef.current) > 0.01) {
          offsetRef.current = normalizeOffset(offsetRef.current + velocityRef.current * dt);
          velocityRef.current *= 0.92;
          applyTransformsToDom(offsetRef.current);
        } else if (isAutoMoving && !isHovering && !lightboxItem) {
          const speed = 0.34;
          if (useCircularWrap) {
            offsetRef.current = normalizeOffset(offsetRef.current + speed * dt);
          } else {
            let next = offsetRef.current + speed * pingPongDirRef.current * dt;
            if (next >= itemCount - 1) {
              next = itemCount - 1;
              pingPongDirRef.current = -1;
            } else if (next <= 0) {
              next = 0;
              pingPongDirRef.current = 1;
            }
            offsetRef.current = next;
          }
          applyTransformsToDom(offsetRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    isActiveSection,
    isInViewport,
    itemCount,
    useCircularWrap,
    isAutoMoving,
    isHovering,
    isDragging,
    lightboxItem,
    normalizeOffset,
    applyTransformsToDom,
  ]);

  // Pointer Drag / Touch Slide Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (itemCount <= 1) return;
    setIsDragging(true);
    velocityRef.current = 0;
    dragLastXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(dx);

    const deltaItems = -dx / (cardSpacing * 0.85);
    offsetRef.current = normalizeOffset(offsetRef.current + deltaItems);
    velocityRef.current = deltaItems * 24;
    applyTransformsToDom(offsetRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const stepBy = (delta: number) => {
    velocityRef.current = 0;
    offsetRef.current = normalizeOffset(Math.round(offsetRef.current) + delta);
    applyTransformsToDom(offsetRef.current);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    velocityRef.current = 0;
    offsetRef.current = normalizeOffset(val);
    applyTransformsToDom(offsetRef.current);
  };

  const activeItem = filteredItems[activeIndex];

  const handleCardClick = (item: CompletedProjectItem, index: number) => {
    if (dragDistanceRef.current > 8) return;

    let diff = index - offsetRef.current;
    if (useCircularWrap) {
      diff = ((diff % itemCount) + itemCount) % itemCount;
      if (diff > itemCount / 2) diff -= itemCount;
    }

    if (Math.abs(diff) < 0.45) {
      setLightboxItem(item);
    } else {
      velocityRef.current = 0;
      offsetRef.current = normalizeOffset(index);
      applyTransformsToDom(offsetRef.current);
    }
  };

  const handleLightboxNav = (dir: -1 | 1) => {
    if (!lightboxItem || itemCount <= 1) return;
    const currentIdx = filteredItems.findIndex((x) => x.id === lightboxItem.id);
    const nextIdx = (currentIdx + dir + itemCount) % itemCount;
    setLightboxItem(filteredItems[nextIdx]);
    offsetRef.current = nextIdx;
    applyTransformsToDom(nextIdx);
  };

  return (
    <section
      ref={sectionRef}
      id="completed-projects"
      className="scroll-mt-16 w-full py-12 lg:py-16 bg-gradient-to-b from-[#faf9f6] via-[#f2ece1] to-[#faf9f6] text-[#1b1c1a] border-t border-[#b9b2a2]/25 overflow-hidden relative"
    >
      {/* Warm Light Champagne & Iridescent Hologram Aura */}
      <div
        className="absolute inset-x-0 top-0 h-[440px] pointer-events-none opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 22%, rgba(212,168,79,0.22), rgba(14,165,233,0.06) 52%, transparent 80%)",
        }}
      />

      {/* Header (Left Aligned with Filters Directly Below) */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-16 flex flex-col items-start text-left mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf9f6]/90 border border-[#c8a97e]/50 shadow-xs mb-3">
          <Layers className="w-3.5 h-3.5 text-[#8c6223]" />
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
            3D Hologram Exhibition &bull; {completedProjects.length} Installations
          </span>
        </div>

        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl uppercase font-bold tracking-tight text-primary mb-2">
          COMPLETED{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8c6223] via-[#c8a97e] to-[#5a4332]">
            PROJECTS
          </span>
        </h2>

        {/* Category Filter Tabs Directly Below Heading */}
        <div className="mt-4 flex flex-wrap items-center justify-start gap-2">
          {projectCategoryFilters.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleSelectCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#c8a97e] to-[#e6c98e] text-[#1b1206] border-[#a6885c] shadow-[0_6px_18px_rgba(200,169,126,0.35)]"
                    : "bg-[#faf9f6]/80 text-secondary border-[#b9b2a2]/40 hover:border-[#8c6223] hover:text-primary"
                }`}
              >
                {cat.label}{" "}
                <span
                  className={`ml-1 font-mono text-[10px] ${
                    active ? "text-[#3d2817]" : "text-[#8c6223]"
                  }`}
                >
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* LUMINOUS 3D HOLOGRAM PROJECTION STAGE */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full h-[350px] sm:h-[440px] lg:h-[480px] flex items-center justify-center select-none touch-pan-y overflow-hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1450px" }}
      >
        {/* Top Hologram Projector Light Beam Cone */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-full pointer-events-none opacity-60"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(212,168,79,0.22) 175deg, rgba(14,165,233,0.12) 185deg, transparent 218deg)",
          }}
        />

        {/* Perspective Holographic Grid Floor in Brushed Gold */}
        <div
          className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[1600px] h-[280px] pointer-events-none opacity-65"
          style={{
            transform: "perspective(800px) rotateX(72deg)",
            backgroundImage:
              "linear-gradient(to right, rgba(166,136,92,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(166,136,92,0.28) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(ellipse 55% 65% at 50% 45%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 55% 65% at 50% 45%, black 20%, transparent 75%)",
          }}
        />

        {/* Luminous Center Projector Emitter Ring */}
        <div
          className="absolute bottom-7 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-10 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(212,168,79,0.45) 0%, rgba(56,189,248,0.18) 45%, transparent 75%)",
            boxShadow: "0 0 36px rgba(200,169,126,0.35)",
          }}
        />

        {/* 3D Hologram Cards Track (Imperatively positioned via refs for 60fps zero-lag INP) */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => handleCardClick(item, idx)}
              className="absolute w-[220px] sm:w-[290px] lg:w-[320px] h-[285px] sm:h-[360px] lg:h-[390px] rounded-2xl will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Luminous Hologram Card Frame */}
              <div
                ref={(el) => {
                  frameRefs.current[idx] = el;
                }}
                className="relative w-full h-full rounded-2xl overflow-hidden holo-scanline bg-[#faf9f6]/92 border border-[#b9b2a2]/60 transition-[border-color,box-shadow] duration-200"
              >
                {/* Holographic Corner Targeting Brackets */}
                <span className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#a6885c] z-20 pointer-events-none" />
                <span className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#a6885c] z-20 pointer-events-none" />
                <span className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#a6885c] z-20 pointer-events-none" />
                <span className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#a6885c] z-20 pointer-events-none" />

                {/* Product Sample Real Image (Lazy decoded off-center so hero load stays instant) */}
                <img
                  src={item.image}
                  alt={`${item.title} - ${item.categoryLabel}`}
                  draggable={false}
                  loading={idx < 4 && isActiveSection ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />

                {/* Subtle Iridescent Hologram Tint Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-25"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(246,226,156,0.25) 0%, transparent 48%, rgba(56,189,248,0.18) 100%)",
                  }}
                />

                {/* Top Light Glass HUD Tag */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-[#faf9f6]/90 border border-[#c8a97e]/60 text-[10px] font-bold uppercase tracking-wider text-[#5a4332] shadow-xs">
                    {item.categoryLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#faf9f6]/90 font-mono text-[10px] font-semibold text-[#1b1c1a] border border-[#b9b2a2]/50 shadow-xs">
                    {String(idx + 1).padStart(2, "0")}/{String(itemCount).padStart(2, "0")}
                  </span>
                </div>

                {/* Bottom Frosted Ivory Hologram Info Glass Footer */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#faf9f6]/96 via-[#faf9f6]/88 to-transparent z-10 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Sparkles className="w-3 h-3 text-[#8c6223] shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#8c6223] truncate">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-outfit text-sm sm:text-base font-bold text-[#1b1c1a] truncate">
                      <Link
                        href={`/projects/${item.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#8c6223] hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </div>

                  {idx === activeIndex && (
                    <span className="shrink-0 w-8 h-8 rounded-full bg-[#e7dfce]/90 border border-[#a6885c]/60 flex items-center justify-center text-[#5a4332] shadow-xs">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slidable Interactive Hologram Control Deck */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 mt-4 flex flex-col gap-4">
        {itemCount > 1 && (
          <div className="flex items-center gap-4 bg-[#faf9f6]/85 border border-[#b9b2a2]/45 rounded-2xl px-4 py-3 backdrop-blur-sm shadow-xs">
            <MoveHorizontal className="w-4 h-4 text-[#8c6223] shrink-0" />
            <input
              ref={sliderRef}
              type="range"
              min={0}
              max={itemCount - 1}
              step={0.01}
              defaultValue={0}
              onChange={handleSliderChange}
              aria-label="Slide through completed project holograms"
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-[#e7dfce] accent-[#a6885c]"
            />
            <span
              ref={counterRef}
              className="font-mono text-xs font-semibold text-[#5a4332] shrink-0 min-w-[54px] text-right"
            >
              01 / {String(itemCount).padStart(2, "0")}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              disabled={itemCount <= 1}
              aria-label="Previous Hologram Project"
              className="w-10 h-10 rounded-full bg-[#faf9f6] hover:bg-[#e7dfce] text-[#1b1c1a] disabled:opacity-40 border border-[#b9b2a2]/50 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              disabled={itemCount <= 1}
              aria-label="Next Hologram Project"
              className="w-10 h-10 rounded-full bg-[#faf9f6] hover:bg-[#e7dfce] text-[#1b1c1a] disabled:opacity-40 border border-[#b9b2a2]/50 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoMoving((prev) => !prev)}
              className="ml-1 px-4 py-2 rounded-full bg-[#faf9f6] hover:bg-[#e7dfce] border border-[#b9b2a2]/50 text-xs font-semibold uppercase tracking-wider text-[#5a4332] flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
            >
              {isAutoMoving ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#8c6223]" />
                  <span>Auto-Glide On</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#8c6223]" />
                  <span>Auto-Glide Paused</span>
                </>
              )}
            </button>
          </div>

          {activeItem && (
            <div className="flex items-center gap-3 text-xs text-secondary">
              <span className="hidden sm:inline">Active Hologram:</span>
              <span className="font-semibold text-[#5a4332]">{activeItem.title}</span>
              <button
                type="button"
                onClick={() => setLightboxItem(activeItem)}
                className="px-3.5 py-1.5 rounded-full bg-[#e7dfce] hover:bg-[#d8be98] border border-[#c8a97e]/60 text-[#3d2817] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Inspect Photo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Luminous Hologram Inspection Lightbox */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#faf9f6]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl bg-[#faf9f6] border border-[#c8a97e]/70 shadow-[0_25px_70px_rgba(61,40,23,0.22)] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close inspection modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#faf9f6]/90 text-[#1b1c1a] hover:text-[#8c6223] flex items-center justify-center border border-[#b9b2a2]/50 shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[45vh] sm:h-[62vh] bg-[#f4efe6] flex items-center justify-center p-3 sm:p-4">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-w-full max-h-full object-contain rounded-xl"
              />

              {itemCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleLightboxNav(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#faf9f6]/90 hover:bg-[#e7dfce] text-[#1b1c1a] border border-[#b9b2a2]/50 shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLightboxNav(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#faf9f6]/90 hover:bg-[#e7dfce] text-[#1b1c1a] border border-[#b9b2a2]/50 shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#b9b2a2]/30 bg-[#faf9f6]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c6223] block mb-1">
                  {lightboxItem.categoryLabel} &bull; {lightboxItem.tag}
                </span>
                <h3 className="font-outfit text-xl font-bold text-[#1b1c1a]">
                  {lightboxItem.title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/projects/${lightboxItem.id}`}
                  onClick={() => setLightboxItem(null)}
                  className="px-5 py-2.5 rounded-full bg-[#f4f3f0] hover:bg-[#e7dfce] border border-[#b9b2a2]/50 text-[#1b1c1a] text-xs font-bold uppercase tracking-wider"
                >
                  Open Project Page
                </Link>
                <a
                  href="#contact"
                  onClick={() => setLightboxItem(null)}
                  className="golden-shiny-box shiny-sheen px-6 py-2.5 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider"
                >
                  Customise Similar Design
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
