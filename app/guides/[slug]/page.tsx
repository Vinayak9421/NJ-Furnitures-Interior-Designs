import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { guideArticles, collectionHubs } from "@/data/seoRoutes";
import { SITE_URL } from "@/data/showroom";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideArticles.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = guideArticles.find((g) => g.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/guides/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${article.title} | NJ Furniture Journal`,
      description: article.summary,
      url: `${SITE_URL}/guides/${article.slug}`,
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = guideArticles.find((g) => g.slug === slug);
  if (!article) notFound();

  const relatedHub = collectionHubs.find((c) => c.slug === article.relatedCollectionSlug);
  const otherGuides = guideArticles.filter((g) => g.slug !== article.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    author: {
      "@type": "Organization",
      name: "NJ Furniture",
    },
    publisher: {
      "@type": "Organization",
      name: "NJ Furniture",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/NL-logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${article.slug}`,
  };

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Guides", href: "/#faq" },
        { label: article.category, href: `/guides/${article.slug}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="max-w-4xl">
        <header className="mb-8 pb-6 border-b border-[#b9b2a2]/30">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe6] border border-[#c8a97e]/50 text-[10px] font-bold uppercase tracking-widest text-[#5a4332]">
              <BookOpen className="w-3 h-3 text-[#8c6223]" />
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-secondary">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary leading-tight mb-4">
            {article.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#3d2817] leading-relaxed bg-[#f4efe6]/70 p-4 sm:p-5 rounded-2xl border border-[#c8a97e]/35">
            {article.summary}
          </p>
        </header>

        <div className="space-y-8 mb-12">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-outfit text-xl sm:text-2xl font-bold text-primary">
                {sec.heading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* CTA & Related Category */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#f4efe6] border border-[#c8a97e]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="font-outfit text-lg font-bold text-primary">
              Ready to plan your furniture or interior upgrade?
            </h2>
            <p className="text-xs sm:text-sm text-secondary mt-1">
              Talk to our master craftsmen for personalised sizing, swatches, and factory-direct quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            {relatedHub && (
              <Link
                href={`/collections/${relatedHub.slug}`}
                className="px-5 py-2.5 rounded-full bg-[#faf9f6] border border-[#b9b2a2]/50 text-xs font-bold uppercase tracking-wider text-primary hover:bg-[#e7dfce]"
              >
                View {relatedHub.shortTitle}
              </Link>
            )}
            <Link
              href="/#contact"
              className="golden-shiny-box shiny-sheen px-5 py-2.5 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* More Guides */}
        <section className="pt-8 border-t border-[#b9b2a2]/25">
          <h2 className="font-outfit text-lg font-bold uppercase tracking-wider text-primary mb-4">
            More Material &amp; Buying Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="p-4 rounded-2xl bg-[#f4f3f0] hover:bg-[#f4efe6] border border-[#b9b2a2]/35 hover:border-[#c8a97e] transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c6223] block">
                    {g.category}
                  </span>
                  <h3 className="font-outfit text-sm font-bold text-primary mt-0.5">
                    {g.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8c6223] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
