"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { faqItems } from "@/data/faq";

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-16 w-full px-4 sm:px-6 lg:px-16 py-12 lg:py-18 bg-[#faf9f6] border-t border-[#b9b2a2]/25 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Left-Aligned Header */}
        <div className="flex flex-col items-start text-left mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f4efe6] border border-[#c8a97e]/45 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#8c6223]" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
              Questions &amp; Answers
            </span>
          </div>

          <h2
            id="faq-heading"
            className="font-outfit text-2xl sm:text-3xl lg:text-4xl uppercase font-bold tracking-tight text-primary mb-2"
          >
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-secondary max-w-2xl leading-relaxed">
            Clear answers about our handmade customisable furniture, readymade wooden Mandirs, turnkey home interior renovations, timber grades, and installation warranty.
          </p>
        </div>

        {/* Accordion List (Semantic <dl> for SEO / AEO / GEO indexing) */}
        <dl className="space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-[#f6f1e7]/75 border-[#c8a97e]/70 shadow-sm"
                    : "bg-[#faf9f6] border-[#b9b2a2]/35 hover:border-[#c8a97e]/60"
                }`}
              >
                <dt>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col gap-1 pr-2">
                      <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#8c6223]">
                        {item.category}
                      </span>
                      <span className="font-outfit text-sm sm:text-base font-bold text-primary leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#5a4332] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </dt>

                {/* Keep answer in semantic DOM so search/AI crawlers index every Q&A cleanly */}
                <dd
                  id={panelId}
                  aria-labelledby={buttonId}
                  className={`px-5 sm:px-6 overflow-hidden transition-all duration-200 ${
                    isOpen ? "pb-5 max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="font-sans text-xs sm:text-sm text-secondary leading-relaxed pt-1 border-t border-[#c8a97e]/20">
                    {item.answer}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Bottom AEO Callout */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#f4efe6] border border-[#c8a97e]/45 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#8c6223] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-outfit text-sm font-bold text-primary">
                Have a custom dimension or layout question?
              </h3>
              <p className="font-sans text-xs text-secondary mt-0.5">
                Talk directly with our furniture craftsmen for personalised sizing, timber samples, and turnkey interior estimates.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="golden-shiny-box shiny-sheen px-5 py-2.5 rounded-full text-[#1b1206] font-sans text-xs font-extrabold uppercase tracking-wider shrink-0"
          >
            Ask Our Team
          </a>
        </div>
      </div>
    </section>
  );
};
