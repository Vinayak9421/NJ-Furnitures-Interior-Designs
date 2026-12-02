"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TreePine, Check, ArrowRight, MapPin, Navigation } from "lucide-react";
import { collectionHubs, locationHubs, guideArticles } from "@/data/seoRoutes";
import { SHOWROOM_ADDRESS, SHOWROOM_MAPS_LINK } from "@/data/showroom";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="w-full bg-[#f4f3f0] border-t border-[#b9b2a2]/30 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-16 pt-12 lg:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 mb-14">
          {/* Brand Info, Official Address & Newsletter */}
          <div className="lg:col-span-4 flex flex-col justify-between pr-0 lg:pr-6">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-3 w-fit">
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-primary flex items-center justify-center">
                  <Image
                    src="/NL-logo.png"
                    alt="NJ Furniture"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <span className="font-sans text-lg font-bold tracking-[0.16em] uppercase text-primary">
                  NJ FURNITURE
                </span>
              </Link>

              <p className="font-sans text-xs sm:text-sm text-secondary leading-relaxed max-w-sm">
                Handmade, customisable architectural furniture, turnkey interior renovations, and readymade hand-carved pure timber Mandirs.
              </p>

              {/* Official Showroom Address for Visitors & Crawlers */}
              <div className="p-3.5 rounded-2xl bg-[#faf9f6] border border-[#c8a97e]/40 space-y-2 max-w-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <address className="not-italic font-sans text-xs text-[#3d2817] leading-relaxed font-medium">
                    {SHOWROOM_ADDRESS}
                  </address>
                </div>
                <a
                  href={SHOWROOM_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 hover:text-emerald-950 underline underline-offset-2"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Open Google Maps Directions</span>
                </a>
              </div>
            </div>

            <div className="mt-8 lg:mt-6">
              <div className="font-sans text-[10px] font-bold uppercase text-secondary mb-2 tracking-[0.16em]">
                Material Bulletin &amp; Journal
              </div>
              <form
                onSubmit={handleSubscribe}
                className="flex flex-wrap sm:flex-nowrap items-center gap-2 max-w-sm"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 h-11 px-4 rounded-full bg-[#faf9f6] text-primary placeholder:text-secondary border border-[#b9b2a2]/40 text-xs focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="h-11 px-5 sm:px-6 rounded-full bg-primary text-white font-sans text-xs font-semibold uppercase tracking-wider hover:bg-black/90 transition-colors shrink-0 flex items-center gap-1.5 shadow-sm"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Subscribed</span>
                    </>
                  ) : (
                    <>
                      <span>Join</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
              {subscribed && (
                <span className="text-[11px] text-emerald-800 font-medium mt-1.5 block animate-in fade-in">
                  Welcome to our quarterly timber monograph and private previews.
                </span>
              )}
            </div>
          </div>

          {/* Collections Directory Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-bold uppercase text-secondary mb-4 tracking-[0.16em]">
              Collections
            </h3>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              {collectionHubs.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/collections/${hub.slug}`}
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    {hub.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & AEO Resources Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-bold uppercase text-secondary mb-4 tracking-[0.16em]">
              Buying Guides
            </h3>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              {guideArticles.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="text-secondary hover:text-primary transition-colors line-clamp-1"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Locations & Support Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-bold uppercase text-secondary mb-4 tracking-[0.16em]">
              Service Locations
            </h3>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              {locationHubs.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    {loc.city}
                  </Link>
                </li>
              ))}
              <li className="pt-1 border-t border-[#b9b2a2]/20">
                <Link
                  href="/#contact"
                  className="text-primary font-semibold hover:text-amber-900 transition-colors"
                >
                  Contact &amp; Quote &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  FAQs &amp; Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#b9b2a2]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary text-center sm:text-left">
          <div className="flex items-center gap-2">
            <TreePine className="w-4 h-4 text-emerald-800 shrink-0" />
            <span>© {new Date().getFullYear()} NJ Furniture. All Rights Reserved.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>Handmade Customisable Furniture &bull; Readymade Mandirs &bull; Interiors</span>
            <Link href="/sitemap.xml" className="font-mono text-[10px] uppercase hover:text-primary">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
