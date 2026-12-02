"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Star, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CatalogProduct, allProducts } from "@/data/furniture";
import { useCart } from "@/context/CartContext";

interface AllProductsProps {
  onSelectProduct?: (product: CatalogProduct) => void;
}

export const AllProducts: React.FC<AllProductsProps> = ({ onSelectProduct }) => {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = ["All", "Sofas", "Beds", "Mattresses", "Dining"];

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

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
    <section id="all-products" className="w-full px-5 lg:px-20 py-16 lg:py-24 bg-surface">
      {/* Header with Category Filter Tabs & Navigation (Matching Stitch Section 3) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[#b9b2a2]/20">
        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary mb-1 block">
            Catalogue & Collections
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl uppercase text-primary font-bold tracking-tight">
            ALL PRODUCTS
          </h2>
        </div>

        {/* Category Filter Pills & Arrows */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-[#f4f3f0] p-1 rounded-full border border-[#b9b2a2]/30">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 ml-2">
            <button
              type="button"
              aria-label="Previous Page"
              className="w-9 h-9 rounded-full bg-surface-container text-primary hover:bg-surface-high flex items-center justify-center border border-[#b9b2a2]/30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next Page"
              className="w-9 h-9 rounded-full bg-surface-container text-primary hover:bg-surface-high flex items-center justify-center border border-[#b9b2a2]/30 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid: 3 Columns x 2 Rows Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-10">
        {filteredProducts.map((product) => {
          const isAdded = addedId === product.id;

          return (
            <div
              key={product.id}
              onClick={() => onSelectProduct?.(product)}
              className="flex flex-col group cursor-pointer transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="w-full aspect-[4/3] bg-surface-container rounded-2xl relative overflow-hidden flex items-center justify-center p-6 border border-[#b9b2a2]/30 group-hover:shadow-md group-hover:border-[#b9b2a2]/60 transition-all duration-300">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    width={400}
                    height={300}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Add to Cart Quick Trigger */}
                <button
                  type="button"
                  onClick={(e) => handleQuickAdd(product, e)}
                  aria-label={`Add ${product.name} to cart`}
                  className={`absolute bottom-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
                    isAdded
                      ? "bg-emerald-700 text-white scale-110"
                      : "bg-primary text-white hover:bg-black/90 group-hover:scale-105"
                  }`}
                >
                  {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
              </div>

              {/* Title & Price */}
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

      {/* Centered Call to Action (Matching Stitch Spec) */}
      <div className="w-full flex justify-center mt-14">
        <a
          href="#completed-projects"
          className="px-8 py-3.5 rounded-full bg-primary text-white font-sans text-xs font-semibold uppercase tracking-[0.1em] hover:bg-black/90 transition-all shadow-sm"
        >
          Explore Completed Projects (47)
        </a>
      </div>
    </section>
  );
};

