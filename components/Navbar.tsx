"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  MapPin,
  Navigation,
  ChevronDown,
} from "lucide-react";
import {
  SHOWROOM_ADDRESS,
  SHOWROOM_MAPS_LINK,
  decodeInteractivePhone,
} from "@/data/showroom";

interface NavbarProps {
  onNavigateSection?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [contactNumber, setContactNumber] = useState<string | null>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home Story", href: "#home-welcome" },
    { label: "Collection", href: "#collection" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Completed Projects", href: "#completed-projects" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleLogoClick = (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isHome) {
      if (onNavigateSection) {
        onNavigateSection(href);
      } else {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  const handleToggleContactSidebar = () => {
    setMobileMenuOpen(false);
    setSidebarOpen((prev) => {
      const next = !prev;
      if (next) {
        setContactNumber(decodeInteractivePhone());
      }
      return next;
    });
  };

  const handleDialNumber = () => {
    const resolved = contactNumber || decodeInteractivePhone();
    if (!resolved) return;
    window.location.href = `tel:${resolved.replace(/\s+/g, "")}`;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#faf9f6]/95 backdrop-blur-md shadow-[0_2px_16px_rgba(0,0,0,0.08)]"
            : "bg-[#faf9f6]/90 backdrop-blur-sm"
        }`}
      >
        {/* Top Navigation Row */}
        <div className="h-14 sm:h-15 w-full px-4 sm:px-6 lg:px-16 flex items-center justify-between border-b border-[#b9b2a2]/20">
          {/* Brand Logo & Name */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label="NJ Furniture Home"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden bg-primary flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105 border border-black/10">
              <Image
                src="/NL-logo.png"
                alt="NJ Furniture Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-sans text-[13px] font-bold tracking-[0.15em] uppercase text-primary leading-tight">
              NJ Furniture
            </span>
          </Link>

          {/* Right-Aligned Navigation + Green Animated Contact Us Button */}
          <div className="flex items-center gap-3 sm:gap-5 ml-auto">
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={`/${link.href}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-[12px] font-medium tracking-[0.05em] text-secondary hover:text-primary transition-colors duration-150 relative py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-primary transition-all duration-200 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Green Animated Attention-Grabbing Contact Us Button */}
            <button
              type="button"
              onClick={handleToggleContactSidebar}
              aria-expanded={sidebarOpen}
              aria-controls="horizontal-contact-sidebar"
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-[0_0_18px_rgba(22,163,74,0.45)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              {/* Soft outer attention pulse ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-emerald-500/35 animate-ping pointer-events-none"
                style={{ animationDuration: "2.4s" }}
              />
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-85" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <PhoneCall className="relative w-3.5 h-3.5 shrink-0" />
              <span className="relative">Contact Us</span>
              <ChevronDown
                className={`relative w-3.5 h-3.5 transition-transform duration-200 ${
                  sidebarOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Mobile Menu"
              className="lg:hidden w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:text-primary hover:bg-[#efeeeb] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Small Noticeable Horizontal Address Bar (Always Present & Visible to All Crawlers) */}
        <div
          id="horizontal-contact-sidebar"
          className={`w-full border-b transition-all duration-300 ${
            sidebarOpen
              ? "bg-[#faf9f6] border-emerald-600/50 py-3.5 sm:py-4 shadow-xl"
              : "bg-gradient-to-r from-[#f4efe6] via-[#faf7f0] to-[#f4efe6] border-[#c8a97e]/45 py-1.5"
          }`}
        >
          <div className="w-full px-4 sm:px-6 lg:px-16">
            {/* Compact Always-Visible Address Strip for Visitors & Crawlers */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <address className="not-italic font-medium text-[#3d2817] truncate sm:whitespace-normal">
                  {SHOWROOM_ADDRESS}
                </address>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={SHOWROOM_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Google Maps</span>
                </a>
                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={handleToggleContactSidebar}
                    className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Show Phone &amp; Inquiry</span>
                  </button>
                )}
              </div>
            </div>

            {/* Expanded Horizontal Contact & Bot-Protected Phone Drawer (Opens on Green Contact Us Click) */}
            {sidebarOpen && (
              <div className="mt-3 pt-3 border-t border-[#c8a97e]/35 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in duration-200">
                {/* Bot-Protected Contact Number Block (data-nosnippet, decoded only on client click) */}
                <div
                  data-nosnippet=""
                  className="flex flex-wrap items-center gap-3 bg-emerald-50/90 border border-emerald-300/80 rounded-2xl px-4 py-2.5"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900">
                      Direct Showroom Number
                    </span>
                    <span className="font-mono text-sm sm:text-base font-extrabold text-[#1b1c1a] tracking-wide">
                      {contactNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDialNumber}
                    className="ml-1 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Call Now
                  </button>
                </div>

                {/* Quick Navigation Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={SHOWROOM_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[#f4efe6] hover:bg-[#e7dfce] border border-[#c8a97e]/60 text-xs font-bold text-[#3d2817] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Navigate via Google Maps</span>
                  </a>
                  <Link
                    href="/#contact"
                    onClick={(e) => {
                      setSidebarOpen(false);
                      handleLinkClick(e, "#contact");
                    }}
                    className="golden-shiny-box shiny-sheen px-4 py-2 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider"
                  >
                    Open Quote Form
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close contact sidebar"
                    className="w-8 h-8 rounded-full bg-[#efeeeb] hover:bg-[#e3e2df] text-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Warm Light Mobile Slide-Out Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex flex-col pt-28 pb-8 px-6 bg-[#faf9f6]/98 backdrop-blur-md text-[#1b1c1a] border-b border-[#b9b2a2]/30 animate-in slide-in-from-top-6 duration-200 shadow-2xl">
          <div className="flex flex-col gap-4 py-4 border-b border-[#b9b2a2]/25">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
              Explore Collection
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={`/${link.href}`}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-base font-semibold text-primary hover:text-amber-900 flex items-center justify-between py-1 transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-secondary" />
              </Link>
            ))}
            <button
              type="button"
              onClick={handleToggleContactSidebar}
              className="mt-2 w-full py-3 rounded-full bg-emerald-600 text-white font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact Us &amp; Showroom Details</span>
            </button>
          </div>

          <div className="mt-auto pt-6 border-t border-[#b9b2a2]/25 flex items-center justify-between text-xs text-secondary">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-800" />
              <span>15-Year Heirloom Warranty</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-800" />
              <span>Handmade &amp; Customisable</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
