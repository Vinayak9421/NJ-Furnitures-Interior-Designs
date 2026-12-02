import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { collectionHubs } from "@/data/seoRoutes";
import { completedProjects } from "@/data/completedProjects";
import { newArrivals, allProducts } from "@/data/furniture";
import { SITE_URL } from "@/data/showroom";

export const dynamicParams = false;

export function generateStaticParams() {
  return collectionHubs.map((hub) => ({ category: hub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const hub = collectionHubs.find((c) => c.slug === category);
  if (!hub) return {};

  return {
    title: hub.title,
    description: hub.description,
    keywords: hub.keywords,
    alternates: {
      canonical: `/collections/${hub.slug}`,
    },
    openGraph: {
      title: `${hub.title} | NJ Furniture`,
      description: hub.description,
      url: `${SITE_URL}/collections/${hub.slug}`,
    },
  };
}

export default async function CollectionCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const hub = collectionHubs.find((c) => c.slug === category);
  if (!hub) notFound();

  const matchingProjects =
    hub.categoryKey === "Dining_Beds"
      ? completedProjects.filter((p) => p.category === "Table")
      : completedProjects.filter((p) => p.category === hub.categoryKey);

  const matchingProducts =
    hub.categoryKey === "Dining_Beds"
      ? [...newArrivals, ...allProducts].filter(
          (p) => p.category === "Dining" || p.category === "Beds" || p.category === "Mattresses"
        )
      : hub.categoryKey === "Sofa"
      ? [...newArrivals, ...allProducts].filter((p) => p.category === "Sofas")
      : [];

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Collections", href: "/#collection" },
        { label: hub.shortTitle, href: `/collections/${hub.slug}` },
      ]}
    >
      {/* Hero Header */}
      <header className="mb-10 pb-8 border-b border-[#b9b2a2]/30">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f4efe6] border border-[#c8a97e]/50 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#8c6223]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
            {hub.eyebrow}
          </span>
        </div>

        <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-primary mb-4">
          {hub.headline}
        </h1>

        <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed max-w-3xl mb-6">
          {hub.description}
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#f4efe6] border border-[#c8a97e]/45 max-w-3xl mb-6">
          <p className="font-sans text-xs sm:text-sm font-medium text-[#3d2817]">
            {hub.customizabilityNote}
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl">
          {hub.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary"
            >
              <CheckCircle2 className="w-4 h-4 text-[#8c6223] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </header>

      {/* Catalog Products in Category (if applicable) */}
      {matchingProducts.length > 0 && (
        <section className="mb-12">
          <h2 className="font-outfit text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary mb-5">
            Signature Models ({matchingProducts.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {matchingProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col rounded-2xl bg-[#f4f3f0] border border-[#b9b2a2]/35 p-3 hover:border-[#c8a97e] hover:shadow-md transition-all"
              >
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-white mb-3">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-sans text-xs sm:text-sm font-bold uppercase text-primary group-hover:text-amber-900 truncate">
                  {product.name}
                </h3>
                <span className="text-[11px] text-[#8c6223] font-semibold mt-0.5">
                  Customisable &bull; View Specs &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Real Workshop Installations in Category */}
      {matchingProjects.length > 0 && (
        <section className="mb-12">
          <h2 className="font-outfit text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary mb-5">
            Real Completed Installations ({matchingProjects.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group flex flex-col rounded-2xl bg-[#f4efe6]/70 border border-[#c8a97e]/40 overflow-hidden hover:shadow-lg hover:border-[#c8a97e] transition-all"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#efe8da]">
                  <img
                    src={project.image}
                    alt={`${project.title} - ${project.categoryLabel} by NJ Furniture`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#faf9f6]/90 text-[10px] font-bold uppercase tracking-wider text-[#5a4332] border border-[#c8a97e]/50">
                    {project.tag}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-outfit text-sm font-bold text-primary group-hover:text-[#8c6223]">
                      {project.title}
                    </h3>
                    <span className="text-xs text-secondary">{project.categoryLabel}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8c6223] shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#f4efe6] border border-[#c8a97e]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-outfit text-lg sm:text-xl font-bold text-primary">
            Want {hub.shortTitle} tailored to your space?
          </h2>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Share your name, contact details, and city for a workshop consultation.
          </p>
        </div>
        <Link
          href="/#contact"
          className="golden-shiny-box shiny-sheen px-6 py-3 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider shrink-0"
        >
          Request Custom Quote
        </Link>
      </div>
    </SubpageShell>
  );
}
