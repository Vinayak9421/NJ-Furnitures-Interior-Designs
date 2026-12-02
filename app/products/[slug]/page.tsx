import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ShieldCheck, Ruler, Sparkles, ArrowRight } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { newArrivals, allProducts, CatalogProduct } from "@/data/furniture";
import { SITE_URL } from "@/data/showroom";

const allCatalogProducts: CatalogProduct[] = [...newArrivals, ...allProducts];

export const dynamicParams = false;

export function generateStaticParams() {
  return allCatalogProducts.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = allCatalogProducts.find((p) => p.id === slug);
  if (!product) return {};

  return {
    title: `${product.name} — Customisable ${product.category}`,
    description: `${product.alt}. Finish: ${product.finish || "Natural Solid Hardwood"}. Dimensions: ${product.dimensions || "Customisable to room"}. Handcrafted by NJ Furniture.`,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | NJ Furniture`,
      description: product.alt,
      url: `${SITE_URL}/products/${product.id}`,
      images: [
        {
          url: product.image,
          alt: product.alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = allCatalogProducts.find((p) => p.id === slug);
  if (!product) notFound();

  const related = allCatalogProducts.filter((p) => p.id !== product.id).slice(0, 4);
  const categoryHubHref =
    product.category === "Sofas" ? "/collections/sofas" : "/collections/dining-tables-beds";

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.alt,
    image: product.image,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "NJ Furniture",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount,
    },
    url: `${SITE_URL}/products/${product.id}`,
  };

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Collection", href: "/#collection" },
        { label: product.category, href: categoryHubHref },
        { label: product.name, href: `/products/${product.id}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
        {/* Image Frame */}
        <div className="lg:col-span-6 rounded-3xl bg-[#f4efe6] border border-[#c8a97e]/45 p-4 shadow-md">
          <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-white">
            <img
              src={product.image}
              alt={product.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Specifications */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold mb-2">
              <Star className="w-4 h-4 fill-amber-800" />
              <span>{product.rating}</span>
              <span className="text-secondary font-normal">
                ({product.reviewsCount} verified reviews)
              </span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary mb-2">
              {product.name}
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe6] border border-[#c8a97e]/50 text-[10px] font-bold uppercase tracking-widest text-[#8c6223] mb-4">
              <Sparkles className="w-3 h-3" />
              <span>Handmade &amp; Customisable &bull; Quote on Request</span>
            </div>

            <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
              {product.alt}
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-[#f4efe6]/75 border border-[#b9b2a2]/35 text-xs sm:text-sm">
            {product.finish && (
              <div className="flex items-center justify-between gap-4 border-b border-[#b9b2a2]/20 pb-2.5">
                <span className="text-secondary font-medium">Primary Finish</span>
                <span className="font-bold text-primary">{product.finish}</span>
              </div>
            )}
            {product.dimensions && (
              <div className="flex items-center justify-between gap-4 border-b border-[#b9b2a2]/20 pb-2.5">
                <span className="text-secondary font-medium flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#8c6223]" />
                  Reference Dimensions
                </span>
                <span className="font-mono font-semibold text-primary">{product.dimensions}</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-4">
              <span className="text-secondary font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8c6223]" />
                Craftsmanship Standard
              </span>
              <span className="font-semibold text-emerald-800">
                100% FSC Seasoned Hardwood &bull; Custom Sizing
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/#contact"
              className="golden-shiny-box shiny-sheen px-7 py-3.5 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider flex items-center gap-2"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={categoryHubHref}
              className="px-6 py-3.5 rounded-full bg-[#f4f3f0] hover:bg-[#e7dfce] text-primary border border-[#b9b2a2]/50 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Explore Category Hub
            </Link>
          </div>
        </div>
      </div>

      {/* Related Catalog Pieces */}
      <section className="pt-10 border-t border-[#b9b2a2]/25">
        <h2 className="font-outfit text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary mb-5">
          More Handcrafted Furniture
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="group rounded-2xl bg-[#f4f3f0] border border-[#b9b2a2]/35 p-3 hover:border-[#c8a97e] transition-all"
            >
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-white mb-2.5">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <h3 className="font-sans text-xs font-bold uppercase text-primary group-hover:text-[#8c6223] truncate">
                {item.name}
              </h3>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8c6223]">
                Customisable
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
