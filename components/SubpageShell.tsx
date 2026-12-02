import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ShowroomLocationSection } from "@/components/ShowroomLocationSection";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/data/showroom";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface SubpageShellProps {
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}

export const SubpageShell: React.FC<SubpageShellProps> = ({
  breadcrumbs,
  children,
}) => {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href === "/" ? SITE_URL : `${SITE_URL}${crumb.href}`,
    })),
  };

  return (
    <div className="min-h-screen w-full bg-[#faf9f6] text-[#1b1c1a] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="flex-1 w-full pt-28 sm:pt-30 pb-14 px-4 sm:px-6 lg:px-16 max-w-6xl mx-auto">
        {/* Visible Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-secondary mb-6"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.href}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#b9b2a2]" />}
                {isLast ? (
                  <span className="font-semibold text-primary truncate max-w-[240px] sm:max-w-none">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="hover:text-primary transition-colors"
                  >
                    {crumb.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {children}
      </main>

      <ShowroomLocationSection />
      <Footer />
    </div>
  );
};
