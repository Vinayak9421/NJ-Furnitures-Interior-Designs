"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  Sparkles,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { CatalogProduct, newArrivals, allProducts } from "@/data/furniture";
import { useCart } from "@/context/CartContext";

interface FurnitureCatalogProps {
  onSelectProduct?: (product: CatalogProduct) => void;
}

export const FurnitureCatalog: React.FC<FurnitureCatalogProps> = ({
  onSelectProduct,
}) => {
  const { addItem } = useCart();
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = ["All", "Sofas", "Beds", "Mattresses", "Dining"];

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const scroll = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const cardWidth = 260;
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
    <section
      id="collection"
      className="scroll-mt-16 w-full px-4 sm:px-6 lg:px-16 py-8 lg:py-12 bg-surface border-t border-[#b9b2a2]/20 overflow-hidden"
    >
      {/* Unified Section Header (Left Aligned) */}
      <div className="flex flex-col items-start text-left w-full mb-5">
        <h2 className="font-outfit text-2xl sm:text-3xl lg:text-4xl uppercase text-primary font-bold tracking-tight">
          OUR COLLECTION
        </h2>
      </div>

      {/* TOP HIGHLIGHTED SUBSECTION: NEW ARRIVALS (Compact 16:10 proportions so entire block fits in viewport) */}
      <div
        id="new-arrivals"
        className="scroll-mt-16 w-full rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#f6f1e7] via-[#faf8f3] to-[#f1eadc] border border-[#c8a97e]/45 p-4 sm:p-6 shadow-sm mb-10"
      >
        <div className="flex items-end justify-between gap-4 pb-3.5 border-b border-[#c8a97e]/30 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#e7dfce] border border-[#c8a97e]/50 mb-1.5">
              <Sparkles className="w-3 h-3 text-[#8c6223]" />
              <span className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[#5a4332]">
                Highlighted Releases
              </span>
            </div>
            <h3 className="font-outfit text-xl sm:text-2xl uppercase text-primary font-bold tracking-tight">
              NEW ARRIVALS
            </h3>
          </div>

          {/* Mobile/Tablet Horizontal Scroll Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous New Arrival"
              className="w-8 h-8 rounded-full bg-[#faf9f6] text-primary hover:bg-[#e7dfce] transition-colors flex items-center justify-center border border-[#c8a97e]/40 shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1 px-1">
              {newArrivals.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    scrollIndex === i ? "w-4 bg-[#8c6223]" : "w-1.5 bg-[#b9b2a2]/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next New Arrival"
              className="w-8 h-8 rounded-full bg-[#faf9f6] text-primary hover:bg-[#e7dfce] transition-colors flex items-center justify-center border border-[#c8a97e]/40 shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop 4-Col Fit + Mobile Horizontal Snap Carousel */}
        <div className="relative w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex lg:grid lg:grid-cols-4 items-stretch gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible scroll-smooth py-1 no-scrollbar"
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
                  className="shrink-0 w-[235px] sm:w-[260px] lg:w-auto flex flex-col group cursor-pointer transition-all duration-300"
                >
                  <div
                    className={`w-full aspect-[16/10] relative overflow-hidden rounded-2xl border transition-all duration-300 group-hover:shadow-md bg-[#faf9f6] p-2 ${
                      isSpotlight
                        ? "border-[#c8a97e]/75 ring-1 ring-[#c8a97e]/30"
                        : "border-[#b9b2a2]/35"
                    }`}
                  >
                    {isSpotlight && (
                      <span className="absolute top-3 left-3 font-sans text-[9px] font-bold uppercase tracking-[0.14em] text-[#5a4332] bg-[#e7dfce]/95 px-2.5 py-0.5 rounded-full border border-[#c8a97e]/50 shadow-xs z-10">
                        Spotlight
                      </span>
                    )}

                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#f4f3f0]">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        sizes="(max-width: 640px) 235px, (max-width: 1024px) 260px, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(product, e)}
                      aria-label={`Quick add ${product.name}`}
                      className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md z-10 cursor-pointer ${
                        isAdded
                          ? "bg-emerald-700 text-white scale-110"
                          : "bg-[#3d2817] text-white hover:bg-[#5a4332] group-hover:scale-105"
                      }`}
                    >
                      {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="mt-2.5 flex justify-between items-baseline gap-2">
                    <h4 className="font-sans text-xs sm:text-[13px] uppercase tracking-[0.04em] text-primary font-bold group-hover:text-amber-900 transition-colors truncate">
                      {product.name}
                    </h4>
                    <Link
                      href={`/products/${product.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-sans text-[10px] uppercase tracking-wider text-[#8c6223] font-semibold hover:underline shrink-0"
                    >
                      Customisable &rarr;
                    </Link>
                  </div>

                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-secondary">
                    <div className="flex items-center text-amber-800 font-semibold">
                      <Star className="w-3 h-3 fill-amber-800 text-amber-800 mr-1" />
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
      </div>

      {/* LOWER SUBSECTION: ALL OTHER PRODUCTS (Compact 4-Col Desktop + 16:10 Cards so all rows fit cleanly) */}
      <div id="all-products" className="scroll-mt-16">
        <div className="flex flex-col items-start text-left gap-3 pb-5 border-b border-[#b9b2a2]/20">
          <div>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary mb-0.5 block">
              Complete Signature Range
            </span>
            <h3 className="font-outfit text-xl sm:text-2xl uppercase text-primary font-bold tracking-tight">
              ALL PRODUCTS
            </h3>
          </div>

          <div className="w-full flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1 bg-[#f4f3f0] p-1 rounded-full border border-[#b9b2a2]/30 flex-wrap max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#3d2817] text-white shadow-sm"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous Category View"
                onClick={() => {
                  const idx = categories.indexOf(selectedCategory);
                  setSelectedCategory(categories[(idx - 1 + categories.length) % categories.length]);
                }}
                className="w-8 h-8 rounded-full bg-surface-container text-primary hover:bg-surface-high flex items-center justify-center border border-[#b9b2a2]/30 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next Category View"
                onClick={() => {
                  const idx = categories.indexOf(selectedCategory);
                  setSelectedCategory(categories[(idx + 1) % categories.length]);
                }}
                className="w-8 h-8 rounded-full bg-surface-container text-primary hover:bg-surface-high flex items-center justify-center border border-[#b9b2a2]/30 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Product Grid: 1 col mobile, 2 cols tablet, 4 cols desktop for clean viewport fit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct?.(product)}
                className="flex flex-col group cursor-pointer transition-all duration-300"
              >
                <div className="w-full aspect-[16/10] bg-surface-container rounded-2xl relative overflow-hidden p-2 border border-[#b9b2a2]/30 group-hover:shadow-md group-hover:border-[#c8a97e]/60 transition-all duration-300">
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#f4f3f0]">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(product, e)}
                    aria-label={`Add ${product.name}`}
                    className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md z-10 cursor-pointer ${
                      isAdded
                        ? "bg-emerald-700 text-white scale-110"
                        : "bg-[#3d2817] text-white hover:bg-[#5a4332] group-hover:scale-105"
                    }`}
                  >
                    {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="mt-2.5 flex justify-between items-baseline gap-2">
                  <h4 className="font-sans text-xs sm:text-[13px] uppercase tracking-[0.04em] text-primary font-bold group-hover:text-amber-900 transition-colors truncate">
                    {product.name}
                  </h4>
                  <Link
                    href={`/products/${product.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-sans text-[10px] uppercase tracking-wider text-[#8c6223] font-semibold hover:underline shrink-0"
                  >
                    Customisable &rarr;
                  </Link>
                </div>

                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-secondary">
                  <div className="flex items-center text-amber-800 font-semibold">
                    <Star className="w-3 h-3 fill-amber-800 text-amber-800 mr-1" />
                    <span>{product.rating}</span>
                  </div>
                  <span>•</span>
                  <span>({product.reviewsCount} Reviews)</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered CTA */}
        <div className="w-full flex justify-center mt-8">
          <a
            href="#completed-projects"
            className="golden-shiny-box shiny-sheen px-7 py-3 rounded-full text-[#1b1206] font-sans text-xs font-extrabold uppercase tracking-[0.12em] transition-transform hover:scale-[1.02] shadow-sm"
          >
            Explore Completed Projects (47)
          </a>
        </div>
      </div>
    </section>
  );
};
