"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Hammer, TreePine, Leaf, ShieldAlert, CheckCircle, Sparkles } from "lucide-react";
import { FurnitureCollection } from "@/data/furniture";

interface CraftsmanshipProps {
  collection: FurnitureCollection;
}

const materialsData = [
  {
    name: "Solid American Walnut",
    type: "Timber",
    color: "#3D2817",
    description: "Deep, chocolate hues with dense grain patterns. Kiln-dried over 4 weeks to prevent warping in varying humidity.",
    texture: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRHSdqtCWALMtHuTn4cYw7kmMsP_cHu-bBlu-EHyisUQ7KdQE-yBCWFiaJ9NhpiERdm3tdG_E7GCc08pAr0ex0Yt0H-pvpRVo0cpRcPFYlVsoyAV1mjWx5PNoDS11iPH0pKDy43DTnj_KK6J4iKu-ZRi5IuNXxe3TW0tF6J8g74GsLiXelq-Jky61zrGG3pZWVvAlxaY8uhtMWdV0dtgXhRc4eS5Z72fsYvI1Xfwk",
  },
  {
    name: "European Smoked Oak",
    type: "Timber",
    color: "#635E51",
    description: "Tannin-reactive smoking yields a sophisticated greige tone without artificial chemical stains, showcasing natural medullary rays.",
    texture: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBiinnxZyJUl737YU_Q8vJJz49s0_FtL71lWpguYacX-QHpCCmveGE7VJpBXQpvd2l7YqqiOuQ8qpByk-fZG2rr91w36I2dD-tpIYVdL4opX3F0zrec6BxUcnXgyQ1-IvX3GL67qUFqfplpolA4BeHHjA0vfmrH_R8Q_QHc1KC0072Ki-_VJq6DYvWvqLIrzK8iYYnU1ld9M6E6VPEXhJfJLVG5_X4tGp2t8krIIo",
  },
  {
    name: "Full-Grain Italian Aniline",
    type: "Upholstery",
    color: "#A05A2C",
    description: "Unharmed by synthetic topcoats; breathes naturally and builds a unique, buttery patina through years of tactile contact.",
    texture: "https://lh3.googleusercontent.com/aida-public/AB6AXuBePyRnTG74Gmot6B9GAu08ian1KfU_HxqjCLpUm9TUt6kecc5tHDmqPUQto_sDqaKuNJ9wHt2Jd_asZQewY5plYoPKVSCyXIkhF1ppYouHpKXG87OOmNHiO-ZsXNcBkoVnFdAIsz7h-pOuP1NHXzvKCPwYlPNQD_XKt0uxe4DXaE5Z-FNN7S4efmpxMnHvryNfsJx2o-AXF5e1CpOeO96wjkc4koFa2dAzxCZFyVI",
  },
  {
    name: "Brushed Solid Brass",
    type: "Hardware",
    color: "#C8A97E",
    description: "Machined from solid brass billet with satin hairline brushed finish. Unlacquered to age gracefully with subtle golden warmth.",
    texture: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtsh4S4Y8hEBOwgL3e5GTjidZtqw2rbWX57DxBNrNZvdO0GimeG4EMZMdJhW7wgZHyAgj4B4trutJ0QoY6_QRUGfaXIck6SedCk1iFYGa1UesUjes3QoMEA15DMq-Gsf55bC2OtoAgKEvEUYOb0qUQPbXdenwVXKkDh1dr9gD-AO7_cuzhRyOUaSy4RsGKA9EB7y1Z_6hU_kSdO00uGJPfWd8ljddR48URExAVWbw",
  },
];

export const Craftsmanship: React.FC<CraftsmanshipProps> = ({ collection }) => {
  const [selectedMat, setSelectedMat] = useState(materialsData[0]);

  return (
    <section
      id="craftsmanship"
      className="w-full px-5 lg:px-20 py-16 lg:py-24 bg-[#faf9f6] border-t border-[#b9b2a2]/20"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-900 mb-2">
          Material Honesty & Joinery
        </span>
        <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl uppercase text-primary font-bold tracking-tight mb-4">
          {collection.craftsmanshipSection.title}
        </h2>
        <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
          {collection.craftsmanshipSection.description}
        </p>
      </div>

      {/* Two Column Layout: Interactive Material Station & Sustainability Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Interactive Swatch Explorer */}
        <div className="lg:col-span-7 bg-[#efeeeb] p-6 sm:p-10 rounded-2xl border border-[#b9b2a2]/30 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                Explore Tactile Palette
              </span>
              <span className="text-xs font-mono text-secondary">{selectedMat.type}</span>
            </div>

            {/* Swatch Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {materialsData.map((mat) => {
                const isSelected = selectedMat.name === mat.name;
                return (
                  <button
                    key={mat.name}
                    type="button"
                    onClick={() => setSelectedMat(mat)}
                    className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col gap-2 ${
                      isSelected
                        ? "bg-[#faf9f6] border-primary shadow-md"
                        : "bg-[#faf9f6]/60 border-[#b9b2a2]/30 hover:border-secondary"
                    }`}
                  >
                    <div
                      className="w-full h-8 rounded-lg border border-black/10 shadow-xs"
                      style={{ backgroundColor: mat.color }}
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-primary truncate leading-tight">
                        {mat.name.split(" ")[1] || mat.name}
                      </span>
                      <span className="text-[10px] text-secondary">{mat.type}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Material Card Display */}
            <div className="bg-[#faf9f6] p-6 rounded-xl border border-[#b9b2a2]/40 flex flex-col sm:flex-row gap-6 items-center">
              <div
                className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-lg overflow-hidden shrink-0 border border-[#b9b2a2]/30 shadow-xs"
                style={{ position: "relative" }}
              >
                <Image
                  src={selectedMat.texture}
                  alt={selectedMat.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-amber-800" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Natural Origin
                  </span>
                </div>
                <h4 className="text-lg font-bold text-primary mb-2">{selectedMat.name}</h4>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  {selectedMat.description}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#b9b2a2]/20 flex items-center justify-between text-xs text-secondary">
            <span>Preserved with cold-pressed Swedish linseed wax</span>
            <span className="font-semibold text-primary">0% VOC Indoor Air Safety</span>
          </div>
        </div>

        {/* Right Column: Sustainability & Joinery Commitments */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Sustainability Box */}
          <div className="p-8 rounded-2xl bg-[#faf9f6] border border-[#b9b2a2]/40 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-primary uppercase tracking-tight mb-2">
              {collection.sustainabilitySection.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed mb-6">
              {collection.sustainabilitySection.description}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#b9b2a2]/20">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-primary">FSC Certified</span>
                <span className="text-[11px] text-secondary">Responsible forestry</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-primary">Circular Offcuts</span>
                <span className="text-[11px] text-secondary">Zero millwork timber waste</span>
              </div>
            </div>
          </div>

          {/* Joinery Benchmark Box */}
          <div className="p-8 rounded-2xl bg-[#efeeeb] border border-[#b9b2a2]/40 shadow-sm flex flex-col justify-between flex-1">
            <div>
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center mb-4">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-primary uppercase tracking-tight mb-2">
                Pure Architectural Joinery
              </h3>
              <p className="text-sm text-secondary leading-relaxed">
                We reject quick-assembly mechanical fasteners. Our frames are anchored by interlocking
                mortise and tenon joints, glued with plant-derived animal-safe bonding agents that flex
                naturally with seasonal moisture changes without cracking.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-6 text-xs font-bold uppercase tracking-wider text-amber-900">
              <CheckCircle className="w-4 h-4" />
              <span>Tested to 100,000 Cyclic Load Pressures</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

