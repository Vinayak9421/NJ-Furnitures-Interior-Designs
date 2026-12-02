"use client";

import React, { useState, useCallback, useEffect } from "react";
import { CartProvider } from "@/context/CartContext";
import { LogoIntroCurtain } from "@/components/LogoIntroCurtain";
import { Navbar } from "@/components/Navbar";
import { HeroScrollytelling } from "@/components/HeroScrollytelling";
import { HomeWelcomeBanner } from "@/components/HomeWelcomeBanner";
import { FurnitureCatalog } from "@/components/FurnitureCatalog";
import { Philosophy } from "@/components/Philosophy";
import { CompletedProjects } from "@/components/CompletedProjects";
import { ContactUsSection } from "@/components/ContactUsSection";
import { FaqSection } from "@/components/FaqSection";
import { ShowroomLocationSection } from "@/components/ShowroomLocationSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { collections, CatalogProduct } from "@/data/furniture";

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [homeRevealed, setHomeRevealed] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [skipIntro, setSkipIntro] = useState(false);

  const activeCollection = collections[0];

  const scrollToTarget = useCallback((selector: string) => {
    setTimeout(() => {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 90);
  }, []);

  // Automatically reveal & skip intro if visitor lands from a subpage with a hash (#contact, #collection, #faq, etc.)
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash && window.location.hash !== "#hero") {
      const targetHash = window.location.hash;
      const raf = requestAnimationFrame(() => {
        setSkipIntro(true);
        setHomeRevealed(true);
        scrollToTarget(targetHash);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [scrollToTarget]);

  const handleHeroReady = useCallback(() => {
    setAssetsReady(true);
  }, []);

  const handleRevealHome = useCallback(() => {
    setHomeRevealed(true);
    scrollToTarget("#home-welcome");
  }, [scrollToTarget]);

  const handleNavigateSection = useCallback(
    (href: string) => {
      if (!homeRevealed) {
        setHomeRevealed(true);
      }
      scrollToTarget(href);
    },
    [homeRevealed, scrollToTarget]
  );

  const handleScrollToContact = () => {
    handleNavigateSection("#contact");
  };

  return (
    <CartProvider>
      {/* Animated Brand Logo Intro & Asset Preloader Curtain */}
      <LogoIntroCurtain
        loadProgress={loadProgress}
        assetsReady={assetsReady}
        skipOnHash={skipIntro}
      />

      <main className="w-full min-h-screen bg-surface selection:bg-amber-900 selection:text-stone-100 flex flex-col">
        {/* Compact Sticky Header Navigation */}
        <Navbar onNavigateSection={handleNavigateSection} />

        {/* 1. Sacred Mandir Launch Scrollytelling Stage */}
        <HeroScrollytelling
          collection={activeCollection}
          homeRevealed={homeRevealed}
          onRevealHome={handleRevealHome}
          onOpenBuyNow={handleScrollToContact}
          onLoadProgress={setLoadProgress}
          onReady={handleHeroReady}
        />

        {/* Home Page Experience (Always rendered in static HTML for SEO/GEO/AEO, revealed cleanly on button click) */}
        <div
          aria-hidden={!homeRevealed}
          className={
            homeRevealed
              ? "w-full flex flex-col opacity-100 transition-opacity duration-700"
              : "w-full h-0 overflow-hidden opacity-0 pointer-events-none"
          }
        >
          {/* 2. Home Storytelling Screen with Background Video */}
          <HomeWelcomeBanner isRevealed={homeRevealed} />

          {/* 3. Merged Furniture Catalog (New Arrivals highlighted on top + All Products below) */}
          <FurnitureCatalog onSelectProduct={(prod) => setQuickViewProduct(prod)} />

          {/* 4. Style Meets Comfort Philosophy */}
          <Philosophy />

          {/* 5. Completed Projects: Luminous 3D Horizontal Slidable Hologram */}
          <CompletedProjects isActiveSection={homeRevealed} />

          {/* 6. Contact Us Inquiry Section */}
          <ContactUsSection />

          {/* 7. Frequently Asked Questions (SEO / AEO / GEO) */}
          <FaqSection />

          {/* 8. Showroom Geolocation & Google Maps Navigation */}
          <ShowroomLocationSection isRevealed={homeRevealed} />

          {/* 9. Architectural Heritage Footer */}
          <Footer />
        </div>

        {/* Global Interactive Overlays */}
        <CartDrawer />
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      </main>
    </CartProvider>
  );
}
