import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, ShieldCheck, Ruler, ArrowRight, Layers } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";
import { completedProjects } from "@/data/completedProjects";
import { collectionHubs } from "@/data/seoRoutes";
import { SITE_URL } from "@/data/showroom";

export const dynamicParams = false;

export function generateStaticParams() {
  return completedProjects.map((project) => ({ id: project.id }));
}

function getCollectionSlugForCategory(category: string): string {
  switch (category) {
    case "Sofa":
      return "sofas";
    case "Mandir":
      return "readymade-mandirs";
    case "Kitchen":
      return "modular-kitchens";
    case "Wardrobe":
      return "custom-wardrobes";
    case "TV_Decor":
      return "tv-units-wall-decor";
    default:
      return "dining-tables-beds";
  }
}

function getProjectNarrative(category: string, title: string): string {
  switch (category) {
    case "Sofa":
      return `${title} is a real workshop installation by NJ Furniture crafted with kiln-dried solid hardwood framing, high-resilience cushions, and custom-tailored upholstery proportions designed to match the homeowner's living space.`;
    case "Kitchen":
      return `${title} is a custom modular kitchen project fabricated with moisture-resistant plywood cabinetry, smooth soft-close hardware, overhead storage, and durable stone countertops engineered for everyday cooking.`;
    case "Wardrobe":
      return `${title} is a floor-to-ceiling custom bedroom wardrobe built for optimal storage zoning, clean exterior finishes, and effortless daily access.`;
    case "TV_Decor":
      return `${title} is an architectural living room wall unit combining vertical fluted paneling, warm recessed LED lighting, and floating console storage with concealed wiring.`;
    case "Table":
      return `${title} showcases custom dining craftsmanship pairing solid structural timber work with refined tabletop proportions suited for everyday family dining.`;
    case "Mandir":
      return `${title} belongs to our signature Readymade Wooden Mandir series crafted with traditional shikhara detailing, backlit sanctum panels, and concealed pooja storage drawers — ready for doorstep dispatch.`;
    default:
      return `${title} is a completed real installation crafted by NJ Furniture artisans.`;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = completedProjects.find((p) => p.id === id);
  if (!project) return {};

  const description = getProjectNarrative(project.category, project.title);

  return {
    title: `${project.title} — Real ${project.categoryLabel} Installation`,
    description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      title: `${project.title} | NJ Furniture Completed Projects`,
      description,
      url: `${SITE_URL}/projects/${project.id}`,
      images: [
        {
          url: project.image,
          alt: `${project.title} - ${project.categoryLabel}`,
        },
      ],
    },
  };
}

export default async function CompletedProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = completedProjects.find((p) => p.id === id);
  if (!project) notFound();

  const collectionSlug = getCollectionSlugForCategory(project.category);
  const collectionHub = collectionHubs.find((c) => c.slug === collectionSlug);
  const narrative = getProjectNarrative(project.category, project.title);

  const relatedProjects = completedProjects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 6);

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.title} — ${project.categoryLabel}`,
    description: narrative,
    image: `${SITE_URL}${project.image}`,
    creator: {
      "@type": "Organization",
      name: "NJ Furniture",
    },
    genre: project.categoryLabel,
    url: `${SITE_URL}/projects/${project.id}`,
  };

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Completed Projects", href: "/#completed-projects" },
        ...(collectionHub
          ? [{ label: collectionHub.shortTitle, href: `/collections/${collectionHub.slug}` }]
          : []),
        { label: project.title, href: `/projects/${project.id}` },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
        {/* Project Photo */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#f4efe6] border border-[#c8a97e]/50 shadow-md p-3 sm:p-4">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#faf9f6]">
            <img
              src={project.image}
              alt={`${project.title} - ${project.categoryLabel} crafted by NJ Furniture`}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Project Details */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4efe6] border border-[#c8a97e]/55 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#8c6223]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5a4332]">
                {project.tag}
              </span>
            </div>

            <h1 className="font-outfit text-3xl sm:text-4xl font-bold uppercase tracking-tight text-primary mb-2">
              {project.title}
            </h1>
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-[#8c6223] mb-4">
              Category: {project.categoryLabel}
            </p>
            <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
              {narrative}
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-[#f4efe6]/80 border border-[#c8a97e]/35">
            <div className="flex items-start gap-3">
              <Ruler className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-primary block">
                  {project.customizable ? "100% Customisable Sizing & Finish" : "Readymade Sacred Proportions"}
                </span>
                <span className="text-secondary">
                  {project.customizable
                    ? "Tailored dimensions, fabrics, laminates, and solid timber finishes made to your room."
                    : "Pre-crafted in pure seasoned wood for quick doorstep dispatch."}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-primary block">
                  Workshop-Direct Quality &amp; Installation
                </span>
                <span className="text-secondary">
                  Zero showroom markups, seasoned timber framing, and room-of-choice installation.
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/#contact"
              className="golden-shiny-box shiny-sheen px-7 py-3.5 rounded-full text-[#1b1206] text-xs font-extrabold uppercase tracking-wider flex items-center gap-2"
            >
              <span>{project.customizable ? "Customise Similar Design" : "Order Readymade Mandir"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/collections/${collectionSlug}`}
              className="px-6 py-3.5 rounded-full bg-[#f4f3f0] hover:bg-[#e7dfce] text-primary border border-[#b9b2a2]/50 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              All {project.categoryLabel}s
            </Link>
          </div>
        </div>
      </div>

      {/* Related Completed Projects */}
      {relatedProjects.length > 0 && (
        <section className="pt-10 border-t border-[#b9b2a2]/25">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#8c6223]" />
              <h2 className="font-outfit text-xl sm:text-2xl font-bold uppercase tracking-tight text-primary">
                More {project.categoryLabel} Installations
              </h2>
            </div>
            <Link
              href={`/collections/${collectionSlug}`}
              className="text-xs font-bold uppercase tracking-wider text-[#8c6223] hover:underline"
            >
              View Category Hub &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.id}`}
                className="group rounded-2xl bg-[#f4efe6]/60 border border-[#c8a97e]/35 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="relative w-full aspect-[4/3] bg-[#efe8da] overflow-hidden">
                  <img
                    src={rel.image}
                    alt={`${rel.title} - ${rel.categoryLabel}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between">
                  <span className="font-outfit text-sm font-bold text-primary group-hover:text-[#8c6223]">
                    {rel.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#8c6223]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </SubpageShell>
  );
}
