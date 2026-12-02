"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

const combos = [
  {
    id: "combo-nordic-living",
    title: "CURATED LIVING ENSEMBLE",
    subtitle: "Complete architectural living ensemble including the Solvig oak low table, wool scatter cushions, and ambient pendant fixture.",
    price: "Custom Quote",
    numericPrice: 0,
    index: "02 / 08",
    image: "/images/screen_1_d9bc301b.png",
    alt: "Contemporary living room furniture set with natural oak low coffee table, tailored linen sofa, and sculptured pendant lamp",
  },
  {
    id: "combo-dining-sanctuary",
    title: "ARCHITECTURAL DINING ENSEMBLE",
    subtitle: "Solid white oak dining table paired with four sculpted Krokus dining chairs and a matte black cantilevered pendant.",
    price: "Custom Quote",
    numericPrice: 0,
    index: "03 / 08",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBiinnxZyJUl737YU_Q8vJJz49s0_FtL71lWpguYacX-QHpCCmveGE7VJpBXQpvd2l7YqqiOuQ8qpByk-fZG2rr91w36I2dD-tpIYVdL4opX3F0zrec6BxUcnXgyQ1-IvX3GL67qUFqfplpolA4BeHHjA0vfmrH_R8Q_QHc1KC0072Ki-_VJq6DYvWvqLIrzK8iYYnU1ld9M6E6VPEXhJfJLVG5_X4tGp2t8krIIo",
    alt: "Architectural dining table and chairs ensemble",
  },
  {
    id: "combo-japandi-bedroom",
    title: "JAPANDI REST SANCTUARY",
    subtitle: "Skagen brushed oak platform bedstead, twin Vara low nightstands, and pure organic Belgian linen duvet cover.",
    price: "Custom Quote",
    numericPrice: 0,
    index: "04 / 08",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy86I5N482Beq_kUe-tFSTPWM-ScmayJTt_11g0rJakguFiur2vhaE5nRc-Q4QVBktgslfiwCkiG2bpW0PqH7RIYMCNiQsP9IODx2QJAMIbBEBRTNQ7VDd5DTqtTJT3B2lQ17y3Zs79k44aU0qzKrTR4jaHzopKKPX7Qgl_HlEhSnb7E02R4NaPOnNE1v-vo8coWvsrjUXupcPHGcemmDcVLIhPcNYGwkx8zErxb8",
    alt: "Japandi low platform oak bedstead and matching nightstands",
  },
];

export const CuratedCombos: React.FC = () => {
  const { addItem } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);

  const current = combos[activeIndex];

  const nextCombo = () => {
    setActiveIndex((prev) => (prev + 1) % combos.length);
  };

  const prevCombo = () => {
    setActiveIndex((prev) => (prev - 1 + combos.length) % combos.length);
  };

  const handleShopCombo = () => {
    addItem({
      id: current.id,
      name: current.title,
      price: current.price,
      numericPrice: current.numericPrice,
      image: current.image,
      finish: "Full Living Suite",
    });
  };

  return (
    <section id="combos" className="w-full px-5 lg:px-20 py-16 lg:py-24 bg-surface">
      <div
        className="w-full relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] lg:aspect-[1.79/1] min-h-[500px] max-h-[720px] border border-[#b9b2a2]/30 shadow-xl group"
        style={{ position: "relative" }}
      >
        {/* Full Banner Lifestyle Photography (Matching Stitch Section 5) */}
        <Image
          src={current.image}
          alt={current.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="100vw"
          priority
        />

        {/* Ambient Gradient Tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none" />

        {/* Floating Editorial Glass Panel (Matching Stitch Spec) */}
        <div className="absolute inset-y-0 left-0 p-5 sm:p-10 lg:p-16 flex items-center z-10">
          <div className="bg-[#faf9f6]/92 backdrop-blur-md p-6 sm:p-8 lg:p-10 rounded-2xl max-w-md w-full flex flex-col items-start border border-[#b9b2a2]/40 shadow-2xl">
            {/* Slide Counter with Interactive Prev/Next */}
            <div className="flex items-center gap-3 font-sans text-xs text-secondary uppercase tracking-[0.18em] mb-4">
              <button
                type="button"
                onClick={prevCombo}
                aria-label="Previous Combo"
                className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-high transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-primary font-bold font-mono tracking-wider">
                {current.index}
              </span>
              <button
                type="button"
                onClick={nextCombo}
                aria-label="Next Combo"
                className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-high transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Combo Headline */}
            <h3 className="font-sans text-2xl sm:text-3xl uppercase text-primary font-bold tracking-tight mb-3 leading-snug">
              {current.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-secondary leading-relaxed mb-6">
              {current.subtitle}
            </p>

            {/* Price & Action Button */}
            <div className="w-full flex items-center justify-between gap-4 pt-4 border-t border-[#b9b2a2]/20">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                  Special Bundle
                </span>
                <span className="text-2xl font-bold text-primary">{current.price}</span>
              </div>
              <button
                type="button"
                onClick={handleShopCombo}
                className="px-7 py-3 rounded-full bg-primary text-white font-sans text-xs font-semibold uppercase tracking-[0.08em] hover:bg-black/90 transition-all flex items-center gap-2 shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

