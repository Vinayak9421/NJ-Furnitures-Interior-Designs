import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, Ruler, CheckCircle2, ArrowRight } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { locationHubs, collectionHubs } from "@/data/seoRoutes";
import { completedProjects } from "@/data/completedProjects";
import { SITE_URL } from "@/data/showroom";

export const dynamicParams = false;

export function generateStaticParams() {
  return locationHubs.map((loc) => ({ city: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = locationHubs.find((l) => l.slug === city);
  if (!loc) return {};

  return {
    title: `${loc.headline} — Custom Sofas, Kitchens & Mandirs`,
    description: `${loc.intro} Delivery: ${loc.deliveryWindow}. ${loc.measurementOffer}.`,
    alternates: {
      canonical: `/locations/${loc.slug}`,
    },
    openGraph: {
      title: `${loc.headline} | NJ Furniture`,
      description: loc.intro,
      url: `${SITE_URL}/locations/${loc.slug}`,
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = locationHubs.find((l) => l.slug === city);
  if (!loc) notFound();

  const sampleHighlights = completedProjects.slice(0, 6);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Handcrafted Furniture Manufacturing & Home Interior Renovation",
    provider: {
      "@type": "FurnitureStore",
      name: "NJ Furniture",
      url: SITE_URL,
    },
    areaServed: {
      "@type": "City",
      name: loc.city,
    },
    description: loc.intro,
  };

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Locations", href: "/#contact" },
        { label: loc.city, href: `/locations/${loc.slug}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <header className="mb-10 pb-8 border-b border-[#b9b2a2]/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f4efe6] border border-[#c8a97e]/50 mb-3">
          <MapPin className="w-3.5 h-3.5 text-[#8c6223]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
            {loc.city} &bull; {loc.regionLabel}
          </span>
        </div>

        <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-primary mb-4">
          {loc.headline}
        </h1>

        <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed max-w-3xl mb-6">
          {loc.intro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mb-6">
          <div className="p-4 rounded-2xl bg-[#f4efe6] border border-[#c8a97e]/40 flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
            <div className="text-xs">
              <span className="font-bold uppercase tracking-wider text-primary block">
                Delivery &amp; Handover Window
              </span>
              <span className="text-secondary">{loc.deliveryWindow}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#f4efe6] border border-[#c8a97e]/40 flex items-start gap-3">
            <Ruler className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
            <div className="text-xs">
              <span className="font-bold uppercase tracking-wider text-primary block">
                Home Site Survey
              </span>
              <span className="text-secondary">{loc.measurementOffer}</span>
            </div>
          </div>
        </div>

        <h2 className="font-outfit text-base font-bold uppercase tracking-wider text-primary mb-3">
          Popular Requests in {loc.city}
        </h2>
        <ul className="space-y-2 mb-6">
          {loc.popularServices.map((srv) => (
            <li key={srv} className="flex items-start gap-2.5 text-sm text-secondary">
              <CheckCircle2 className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
              <span>{srv}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5a4332] mr-1">
            Areas Covered:
          </span>
          {loc.neighborhoods.map((area) => (
            <span
              key={area}
              className="px-3 py-1 rounded-full bg-[#f4f3f0] border border-[#b9b2a2]/40 text-xs text-secondary"
            >
              {area}
            </span>
          ))}
        </div>
      </header>

      {/* Featured Installations */}
      <section className="mb-12">
        <h2 className="font-outfit text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary mb-5">
          Recent Workshop Installations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sampleHighlights.map((proj) => (
            <Link
              key={proj.id}
              href={`/projects/${proj.id}`}
              className="group rounded-2xl bg-[#f4efe6]/70 border border-[#c8a97e]/40 overflow-hidden hover:shadow-md transition-all"
            >
              <div className="relative w-full aspect-[4/3] bg-[#efe8da] overflow-hidden">
                <img
                  src={proj.image}
                  alt={`${proj.title} - ${proj.categoryLabel} available in ${loc.city}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-outfit text-sm font-bold text-primary group-hover:text-[#8c6223]">
                    {proj.title}
                  </h3>
                  <span className="text-xs text-secondary">{proj.tag}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8c6223]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Collections Directory */}
      <section className="mb-10">
        <h2 className="font-outfit text-lg font-bold uppercase tracking-wider text-primary mb-4">
          Explore Categories Available in {loc.city}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {collectionHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/collections/${hub.slug}`}
              className="px-4 py-2 rounded-full bg-[#f4f3f0] hover:bg-[#e7dfce] border border-[#b9b2a2]/45 text-xs font-semibold text-primary transition-colors"
            >
              {hub.shortTitle} &rarr;
            </Link>
          ))}
        </div>
      </section>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#f4efe6] border border-[#c8a97e]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-outfit text-lg sm:text-xl font-bold text-primary">
            Book a Free Site Visit in {loc.city}
          </h2>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Share your contact details and {loc.city} locality for an exact custom quote.
          </p>
        </div>
        <Link
          href="/#contact"
          className="golden-shiny-box shiny-sheen px-6 py-3 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider shrink-0"
        >
          Contact {loc.city} Team
        </Link>
      </div>
    </SubpageShell>
  );
}
