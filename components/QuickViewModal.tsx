"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Star, ShoppingBag, Check } from "lucide-react";
import { CatalogProduct } from "@/data/furniture";
import { useCart } from "@/context/CartContext";

interface QuickViewModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      numericPrice: product.numericPrice,
      image: product.image,
      finish: product.finish,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#faf9f6] rounded-3xl border border-[#b9b2a2]/40 shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-secondary hover:text-primary transition-colors border border-[#b9b2a2]/20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Visual Container */}
          <div className="p-8 bg-surface-container flex items-center justify-center relative border-b md:border-b-0 md:border-r border-[#b9b2a2]/20">
            <div
              className="relative w-full aspect-square max-w-[320px]"
              style={{ position: "relative" }}
            >
              <Image
                src={product.image}
                alt={product.alt}
                fill
                className="object-contain mix-blend-multiply"
              />
            </div>
            {product.spotlight && (
              <span className="absolute top-6 left-6 font-sans text-[10px] font-bold uppercase tracking-wider text-primary bg-[#faf9f6]/90 px-3 py-1 rounded-full border border-[#b9b2a2]/40 shadow-xs">
                Spotlight Edition
              </span>
            )}
          </div>

          {/* Details & Action */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold mb-2">
                <Star className="w-4 h-4 fill-amber-800" />
                <span>{product.rating}</span>
                <span className="text-secondary font-normal">({product.reviewsCount} verified reviews)</span>
              </div>

              <h3 className="font-sans text-2xl font-bold uppercase tracking-tight text-primary mb-2">
                {product.name}
              </h3>

              <div className="text-xs font-bold uppercase tracking-widest text-amber-900 mb-4">
                Handmade &amp; Customisable &bull; Made to Order
              </div>

              <p className="text-xs sm:text-sm text-secondary leading-relaxed mb-6">
                {product.alt}
              </p>

              {/* Specs */}
              <div className="space-y-2.5 py-4 border-y border-[#b9b2a2]/20 text-xs">
                {product.finish && (
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-medium">Material Finish</span>
                    <span className="font-semibold text-primary">{product.finish}</span>
                  </div>
                )}
                {product.dimensions && (
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-medium">Dimensions</span>
                    <span className="font-mono text-primary font-semibold">{product.dimensions}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-secondary font-medium">Timber Provenance</span>
                  <span className="font-semibold text-emerald-800">100% FSC European Hardwood</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-full font-sans text-xs font-bold uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 shadow-md ${
                  isAdded
                    ? "bg-emerald-700 text-white"
                    : "bg-primary text-white hover:bg-black/90"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Commission Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Inquiry Selection</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

