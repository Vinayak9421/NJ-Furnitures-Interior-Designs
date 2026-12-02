"use client";

import React from "react";
import Image from "next/image";
import { TreePine } from "lucide-react";

export const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="scroll-mt-16 w-full px-4 sm:px-6 lg:px-16 py-12 lg:py-18 bg-surface border-t border-[#b9b2a2]/20 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Narrative & Metrics (Matching Stitch Section 4) */}
        <div className="lg:col-span-6 flex flex-col justify-center pr-0 lg:pr-8">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-900 mb-2 block">
            Our Philosophy
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl uppercase text-primary font-bold tracking-tight leading-tight mb-6">
            STYLE MEETS COMFORT
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed mb-8">
            Every contour is born from deliberate reduction. We combine centuries-old Nordic joinery
            traditions with uncompromised ergonomics, utilizing responsibly harvested European oak and
            breathable raw wools. Designed not just to be looked at, but to be inhabited daily.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-[#b9b2a2]/20">
            <div className="flex flex-col">
              <span className="font-sans text-3xl sm:text-4xl text-primary font-bold tracking-tight">
                1,200+
              </span>
              <p className="font-sans text-xs sm:text-sm text-secondary mt-1.5 leading-snug">
                Unique furniture pieces handcrafted to suit deliberate living spaces.
              </p>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-3xl sm:text-4xl text-primary font-bold tracking-tight">
                98%
              </span>
              <p className="font-sans text-xs sm:text-sm text-secondary mt-1.5 leading-snug">
                Customer satisfaction rate with our tailored delivery and installation service.
              </p>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-2xl sm:text-3xl text-primary font-bold tracking-tight">
                15 Yrs
              </span>
              <p className="font-sans text-xs sm:text-sm text-secondary mt-1.5 leading-snug">
                Structural integrity warranty covering all mortise-and-tenon joints.
              </p>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-2xl sm:text-3xl text-primary font-bold tracking-tight">
                100% FSC
              </span>
              <p className="font-sans text-xs sm:text-sm text-secondary mt-1.5 leading-snug">
                Ethically harvested timber with zero-VOC organic plant wax sealants.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Lifestyle Image (IMAGE_1 from Stitch) */}
        <div className="lg:col-span-6">
          <div
            className="w-full rounded-2xl overflow-hidden bg-surface-container relative aspect-[4/3] lg:aspect-[1.34/1] border border-[#b9b2a2]/30 shadow-lg group"
            style={{ position: "relative" }}
          >
            <Image
              src="/images/screen_2_ad9e9b0a.png"
              alt="Minimalist editorial interior photo: elegant modern mustard yellow armchair next to a sleek minimal white ceramic side table, warm morning sunlight, natural oak parquet floor, warm off-white linen wall, architectural digest style"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Ambient Overlay Tag */}
            <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#faf9f6]/90 backdrop-blur-md border border-[#b9b2a2]/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TreePine className="w-4 h-4 text-emerald-800" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Nordic Oak & Aniline Leather
                </span>
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-secondary hidden sm:inline">
                EDITORIAL DIGEST ARCHIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

