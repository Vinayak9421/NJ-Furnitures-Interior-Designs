"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Plus, Star, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { CatalogProduct, newArrivals } from "@/data/furniture";
import { useCart } from "@/context/CartContext";

interface NewArrivalsProps {
  onSelectProduct?: (product: CatalogProduct) => void;
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({ onSelectProduct }) => {
  const { addItem } = useCart();
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const cardWidth = 340;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });

    const maxIndex = newArrivals.length - 1;
    setScrollIndex((prev) => {
      if (direction === "left") return Math.max(0, prev - 1);
      return Math.min(maxIndex, prev + 1);
    });
  };

  const handleQuickAdd = (product: CatalogProduct, e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      numericPrice: product.numericPrice,
      image: product.image,
      finish: product.finish,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section id="new-arrivals" className="w-full px-5 lg:px-20 pt-8 sm:pt-12 pb-16 lg:pb-24 bg-surface">
      {/* Section Header (Matching Stitch Section 2) */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary mb-2">
          Curation 2025
        </span>
        <h2 className="font-sans text-3xl sm:text-4xl uppercase text-primary font-bold tracking-tight mb-3">
          NEW ARRIVALS
        </h2>
        <p className="font-sans text-sm sm:text-base text-secondary max-w-lg leading-relaxed">
          We source only the finest materials and work with skilled artisans to craft pieces that stand the test of time.
        </p>
      </div>

      {/* Horizontal Carousel Track */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center gap-6 lg:gap-8 overflow-x-auto scroll-smooth py-4 no-scrollbar"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {newArrivals.map((product) => {
            const isSpotlight = product.spotlight;
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct?.(product)}
                style={{ scrollSnapAlign: "start" }}
                className={`shrink-0 flex flex-col group cursor-pointer transition-all duration-300 ${
                  isSpotlight
                    ? "w-[320px] sm:w-[360px] lg:w-[380px]"
                    : "w-[280px] sm:w-[320px] lg:w-[340px]"
                }`}
              >
                {/* Product Card Visual Container */}
                <div
                  className={`w-full relative overflow-hidden flex items-center justify-center p-6 rounded-2xl border border-[#b9b2a2]/30 transition-all duration-300 group-hover:shadow-md ${
                    isSpotlight
                      ? "aspect-[4/4.2] bg-surface-high group-hover:scale-[1.01]"
                      : "aspect-square bg-surface-container group-hover:scale-[1.01]"
                  }`}
                >
                  {/* Spotlight Tag */}
                  {isSpotlight && (
                    <span className="absolute top-4 left-4 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-on-surface bg-surface/90 px-3 py-1 rounded-full border border-[#b9b2a2]/40 shadow-xs z-10">
                      Spotlight
                    </span>
                  )}

                  {/* Product Image */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      width={380}
                      height={380}
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Quick Add Floating Button */}
                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(product, e)}
                    aria-label={`Quick add ${product.name} to cart`}
                    className={`absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
                      isAdded
                        ? "bg-emerald-700 text-white scale-110"
                        : "bg-primary text-white hover:bg-black/90 group-hover:scale-105"
                    }`}
                  >
                    {isAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </button>
                </div>

                {/* Meta & Pricing */}
                <div className="mt-4 flex justify-between items-baseline gap-2">
                  <h3 className="font-sans text-xs sm:text-sm uppercase tracking-[0.06em] text-primary font-bold group-hover:text-amber-900 transition-colors">
                    {product.name}
                  </h3>
                  <span className="font-sans text-xs sm:text-sm text-primary font-bold">
                    {product.price}
                  </span>
                </div>

                {/* Rating & Review Count */}
                <div className="mt-1 flex items-center gap-1.5 text-xs text-secondary">
                  <div className="flex items-center text-amber-800 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-800 text-amber-800 mr-1" />
                    <span>{product.rating}</span>
                  </div>
                  <span>•</span>
                  <span>({product.reviewsCount} Reviews)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls Centered Below (Matching Stitch Spec) */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Previous Slide"
          className="w-10 h-10 rounded-full bg-surface-container text-primary hover:bg-surface-high transition-colors flex items-center justify-center border border-[#b9b2a2]/30 shadow-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Carousel Progress Dots */}
        <div className="flex items-center gap-2 px-2">
          {newArrivals.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                scrollIndex === i ? "w-6 bg-primary" : "w-2 bg-[#b9b2a2]/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Next Slide"
          className="w-10 h-10 rounded-full bg-surface-container text-primary hover:bg-surface-high transition-colors flex items-center justify-center border border-[#b9b2a2]/30 shadow-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

