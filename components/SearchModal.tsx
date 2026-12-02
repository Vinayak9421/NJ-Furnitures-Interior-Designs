"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, X, ArrowUpRight } from "lucide-react";
import { allProducts, newArrivals, CatalogProduct } from "@/data/furniture";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: CatalogProduct) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const combinedProducts = Array.from(
    new Map([...allProducts, ...newArrivals].map((p) => [p.id, p])).values()
  );

  const filtered = query.trim()
    ? combinedProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          (p.finish && p.finish.toLowerCase().includes(query.toLowerCase()))
      )
    : combinedProducts.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/40 backdrop-blur-xs" />

      {/* Search Container */}
      <div className="relative w-full max-w-2xl bg-[#faf9f6] rounded-2xl border border-[#b9b2a2]/40 shadow-2xl overflow-hidden z-10 animate-in fade-in slide-in-from-top-4 duration-200">
        <div className="p-4 border-b border-[#b9b2a2]/20 flex items-center gap-3">
          <Search className="w-5 h-5 text-secondary shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by furniture name, timber type, or category..."
            className="flex-1 bg-transparent border-0 text-sm font-sans text-primary placeholder:text-secondary focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-secondary hover:text-primary text-xs"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:text-primary hover:bg-[#efeeeb]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-[#b9b2a2]/15">
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary block pb-2">
            {query.trim() ? `Search Results (${filtered.length})` : "Curated Recommendations"}
          </span>

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-secondary text-sm">
              No handcrafted architectural pieces found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((prod) => (
              <div
                key={prod.id}
                onClick={() => {
                  onSelectProduct(prod);
                  onClose();
                }}
                className="py-3 flex items-center gap-4 group cursor-pointer hover:bg-[#efeeeb]/50 px-2 rounded-xl transition-colors"
              >
                <div className="relative w-14 h-14 rounded-lg bg-surface-container overflow-hidden shrink-0 border border-[#b9b2a2]/20 p-1 flex items-center justify-center">
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    width={56}
                    height={56}
                    className="object-contain mix-blend-multiply w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold uppercase text-primary group-hover:text-amber-900 transition-colors truncate">
                    {prod.name}
                  </h4>
                  <span className="text-[11px] text-secondary truncate block">
                    {prod.category} • {prod.finish || "Nordic Hardwood"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-primary">{prod.price}</span>
                  <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

