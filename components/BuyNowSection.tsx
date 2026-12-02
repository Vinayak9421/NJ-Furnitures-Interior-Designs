"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Check,
  Clock,
  Award,
} from "lucide-react";
import confetti from "canvas-confetti";
import { FurnitureCollection } from "@/data/furniture";
import { useCart } from "@/context/CartContext";

interface BuyNowSectionProps {
  collection: FurnitureCollection;
}

export const BuyNowSection: React.FC<BuyNowSectionProps> = ({ collection }) => {
  const { addItem } = useCart();
  const [selectedWood, setSelectedWood] = useState("Solid American Walnut");
  const [selectedUpholstery, setSelectedUpholstery] = useState("Cognac Aniline Leather");
  const [isOrdered, setIsOrdered] = useState(false);

  const buy = collection.buyNowSection;

  const handleCheckout = () => {
    // Trigger Awwwards celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#C8A97E", "#3D2817", "#1B1C1A", "#FFFFFF"],
      });
    } catch {
      // Ignore if confetti blocked
    }

    const numericPrice = parseInt(buy.price.replace(/[^\d]/g, ""), 10) || 145000;

    addItem({
      id: `${collection.id}-${selectedWood.toLowerCase().replace(/\s+/g, "-")}`,
      name: `${collection.name} (${selectedWood})`,
      price: buy.price,
      numericPrice,
      image: `${collection.framesPath}/ezgif-frame-001.${collection.frameExtension}`,
      finish: `${selectedWood} • ${selectedUpholstery}`,
    });

    setIsOrdered(true);
    setTimeout(() => setIsOrdered(false), 3000);
  };

  return (
    <section id="reserve" className="w-full px-5 lg:px-20 py-16 lg:py-24 bg-[#efeeeb]">
      <div className="max-w-6xl mx-auto bg-[#faf9f6] rounded-3xl border border-[#b9b2a2]/40 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Product Showcase Visual */}
          <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between bg-gradient-to-b from-[#faf9f6] to-[#f4f3f0] border-b lg:border-b-0 lg:border-r border-[#b9b2a2]/30">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-wider">
                  Custom Commission
                </span>
                <span className="text-xs text-secondary font-mono">
                  {collection.dimensions}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary mb-2">
                {collection.name}
              </h2>
              <p className="text-sm text-secondary leading-relaxed mb-6">
                {collection.description}
              </p>
            </div>

            {/* Preview Frame */}
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface-container border border-[#b9b2a2]/30 p-4 my-6 flex items-center justify-center">
              <Image
                src={`${collection.framesPath}/ezgif-frame-001.${collection.frameExtension}`}
                alt={collection.name}
                width={500}
                height={380}
                className="w-full h-full object-contain mix-blend-multiply"
              />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#faf9f6]/90 backdrop-blur-sm border border-[#b9b2a2]/30 text-[10px] font-bold uppercase tracking-wider text-secondary">
                Live 3D Render
              </div>
            </div>

            {/* Assurances */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#b9b2a2]/20">
              <div className="flex items-center gap-2.5 text-xs text-secondary">
                <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0" />
                <span>{buy.warrantyPolicy}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-secondary">
                <Truck className="w-4 h-4 text-amber-800 shrink-0" />
                <span>Room-of-choice assembly</span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization & Purchase Station */}
          <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              {/* Pricing Header */}
              <div className="flex items-baseline justify-between mb-6 pb-6 border-b border-[#b9b2a2]/20">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-secondary block">
                    Investment Total
                  </span>
                  <div className="text-3xl sm:text-4xl font-bold text-primary font-sans">
                    {buy.price}
                  </div>
                </div>
                <span className="text-xs font-medium text-secondary text-right max-w-[140px]">
                  {buy.unit}
                </span>
              </div>

              {/* Timber Selection */}
              <div className="mb-6">
                <label className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-2.5">
                  Select Hardwood Timber: <span className="font-medium text-amber-900">{selectedWood}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    "Solid American Walnut",
                    "European Smoked Oak",
                    "Blonde Nordic Ash",
                  ].map((wood) => (
                    <button
                      key={wood}
                      type="button"
                      onClick={() => setSelectedWood(wood)}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                        selectedWood === wood
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-[#efeeeb] text-secondary border-transparent hover:border-[#b9b2a2]"
                      }`}
                    >
                      <div className="truncate">{wood.split(" ")[1] || wood}</div>
                      <div className="text-[10px] opacity-75 font-normal">FSC Grade</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upholstery Selection */}
              <div className="mb-6">
                <label className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-2.5">
                  Select Upholstery Weave: <span className="font-medium text-amber-900">{selectedUpholstery}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    "Cognac Aniline Leather",
                    "Oatmeal Belgian Linen",
                    "Chalk Bouclé Fabric",
                  ].map((weave) => (
                    <button
                      key={weave}
                      type="button"
                      onClick={() => setSelectedUpholstery(weave)}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                        selectedUpholstery === weave
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-[#efeeeb] text-secondary border-transparent hover:border-[#b9b2a2]"
                      }`}
                    >
                      <div className="truncate">{weave.split(" ")[0]}</div>
                      <div className="text-[10px] opacity-75 font-normal">Pure Texture</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Specifications List */}
              <div className="space-y-2 mb-8 p-4 rounded-xl bg-[#efeeeb]/70 border border-[#b9b2a2]/30">
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary block mb-1">
                  Crafting Specifications Included:
                </span>
                {buy.specifications.map((spec) => (
                  <div key={spec} className="flex items-center gap-2 text-xs text-secondary">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button & Delivery Notice */}
            <div>
              <button
                type="button"
                onClick={handleCheckout}
                className={`w-full py-4 px-6 rounded-full font-sans text-sm font-bold uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-3 shadow-lg ${
                  isOrdered
                    ? "bg-emerald-700 text-white scale-[1.01]"
                    : "bg-primary text-white hover:bg-black/90 active:scale-[0.99]"
                }`}
              >
                {isOrdered ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Bag • White-Glove Activated</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Reserve with White-Glove Installation</span>
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-secondary text-center">
                <Clock className="w-3.5 h-3.5 text-amber-900" />
                <span>{buy.deliveryPromise}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

