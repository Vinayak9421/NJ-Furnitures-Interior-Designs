"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, ExternalLink, Clock } from "lucide-react";
import {
  SHOWROOM_ADDRESS,
  SHOWROOM_EMBED_URL,
  SHOWROOM_LANDMARK,
  SHOWROOM_MAPS_LINK,
} from "@/data/showroom";

interface ShowroomLocationSectionProps {
  isRevealed?: boolean;
}

export const ShowroomLocationSection: React.FC<ShowroomLocationSectionProps> = ({
  isRevealed = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const [mountMap, setMountMap] = useState(false);

  useEffect(() => {
    if (!isRevealed) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMountMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMountMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isRevealed]);

  return (
    <section
      ref={containerRef}
      id="showroom-location"
      aria-labelledby="geolocation-heading"
      className="scroll-mt-24 w-full px-4 sm:px-6 lg:px-16 py-10 lg:py-14 bg-[#f4efe6] border-t border-[#c8a97e]/35 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf9f6] border border-[#c8a97e]/50 mb-2.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
                Showroom Geolocation
              </span>
            </div>
            <h2
              id="geolocation-heading"
              className="font-outfit text-2xl sm:text-3xl uppercase font-bold tracking-tight text-primary"
            >
              VISIT OUR PANVEL SHOWROOM
            </h2>
          </div>

          <a
            href={SHOWROOM_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-xs font-bold uppercase tracking-wider shadow-md transition-all w-fit"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-[#faf9f6] rounded-3xl border border-[#c8a97e]/45 p-4 sm:p-6 shadow-md">
          {/* Interactive Map Embed (deferred until revealed & scrolled near viewport) */}
          <div className="lg:col-span-7 w-full h-[260px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#b9b2a2]/40 bg-[#efeeeb] flex items-center justify-center">
            {mountMap ? (
              <iframe
                title="NJ Furniture Showroom Location - Sector 16, New Panvel East"
                src={SHOWROOM_EMBED_URL}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <a
                href={SHOWROOM_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 text-center p-6 text-[#5a4332] hover:text-emerald-800 transition-colors"
              >
                <MapPin className="w-8 h-8 text-emerald-700" />
                <span className="font-outfit text-sm font-bold uppercase tracking-wider">
                  New Panvel East Showroom Map
                </span>
                <span className="text-xs text-secondary underline">
                  Click to view live directions on Google Maps
                </span>
              </a>
            )}
          </div>

          {/* Showroom Details & One-Tap Google Maps Navigation */}
          <div className="lg:col-span-5 flex flex-col justify-between p-2 sm:p-4 gap-5">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8c6223] block mb-1">
                    Official Showroom Address
                  </span>
                  <address className="not-italic font-sans text-sm sm:text-base font-semibold text-primary leading-relaxed">
                    {SHOWROOM_ADDRESS}
                  </address>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#f4efe6] border border-[#c8a97e]/35 text-xs text-secondary space-y-1.5">
                <div className="font-semibold text-[#5a4332]">
                  Landmark: {SHOWROOM_LANDMARK}
                </div>
                <div className="flex items-center gap-1.5 text-secondary">
                  <Clock className="w-3.5 h-3.5 text-[#8c6223]" />
                  <span>Open All Days &bull; 10:00 AM – 9:00 PM IST</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={SHOWROOM_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="golden-shiny-box shiny-sheen w-full py-3.5 px-5 rounded-full text-[#1b1206] font-sans text-xs font-extrabold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
              >
                <Navigation className="w-4 h-4" />
                <span>Launch Turn-by-Turn Navigation</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-[11px] text-center text-secondary">
                Direct Google Maps link for instant directions to our Panvel East workshop showroom
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
