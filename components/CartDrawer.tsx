"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Check } from "lucide-react";
import confetti from "canvas-confetti";
import { useCart } from "@/context/CartContext";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart } = useCart();
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
    } catch {
      // Ignore
    }
    setIsCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setIsCheckedOut(false);
      closeCart();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Slide-Over Darkened Luxury Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#161514] text-[#faf9f6] border-l border-[#2e2c28] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#2e2c28] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#c8a97e]" />
              <h2 className="font-sans text-base font-bold uppercase tracking-wider text-[#faf9f6]">
                Commission Bag ({items.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close Bag"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#a8a29e] hover:text-white hover:bg-[#252320] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#24221f] flex items-center justify-center text-[#78716c] mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-1" />
                </div>
                <h3 className="text-base font-bold text-[#faf9f6] mb-1">Your bag is empty</h3>
                <p className="text-xs text-[#a8a29e] max-w-[220px] mb-6">
                  Explore our curated architectural furniture pieces and custom collections.
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="px-6 py-2.5 rounded-full bg-[#c8a97e] text-black text-xs font-semibold uppercase tracking-wider hover:bg-[#bfa075] transition-all"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#22201d] border border-[#33302b] flex gap-4 items-center"
                >
                  <div className="relative w-18 h-18 rounded-lg bg-[#faf9f6] overflow-hidden shrink-0 border border-white/10 p-1 flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={72}
                      height={72}
                      className="object-contain mix-blend-multiply w-full h-full"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans text-xs font-bold uppercase tracking-tight text-[#faf9f6] truncate">
                      {item.name}
                    </h4>
                    {item.finish && (
                      <span className="text-[10px] text-[#a8a29e] truncate block mt-0.5">
                        {item.finish}
                      </span>
                    )}
                    <span className="font-sans text-xs font-bold text-[#c8a97e] block mt-1">
                      {item.price}
                    </span>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center bg-[#181715] rounded-full border border-[#383530] px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-5 h-5 flex items-center justify-center text-[#a8a29e] hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold px-2 text-[#faf9f6]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-5 h-5 flex items-center justify-center text-[#a8a29e] hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                        className="text-[#78716c] hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#2e2c28] bg-[#1a1917] space-y-4">
              {/* Delivery Assurance */}
              <div className="flex items-center gap-2 text-xs text-[#a8a29e] bg-[#24221f] p-2.5 rounded-lg border border-[#33302b]">
                <ShieldCheck className="w-4 h-4 text-[#c8a97e] shrink-0" />
                <span>Complimentary white-glove unboxing & assembly included.</span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between items-baseline pt-2">
                <span className="text-xs uppercase font-bold tracking-wider text-[#a8a29e]">
                  Pricing Model
                </span>
                <span className="text-sm font-bold font-sans text-[#faf9f6]">
                  Custom Quote on Consultation
                </span>
              </div>

              {/* Checkout Trigger */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckedOut}
                className="w-full py-4 rounded-full bg-[#c8a97e] text-black font-sans text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#d6b78d] transition-all flex items-center justify-center gap-2 shadow-lg disabled:bg-emerald-700 disabled:text-white"
              >
                {isCheckedOut ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Order Confirmed • Artisan Assigned</span>
                  </>
                ) : (
                  <>
                    <span>Proceed to Custom Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
