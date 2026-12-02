export type ProjectCategory =
  | "Sofa"
  | "Kitchen"
  | "Wardrobe"
  | "TV_Decor"
  | "Table"
  | "Mandir";

export interface CompletedProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  image: string;
  customizable: boolean;
  tag: string;
}

const rawSamples: { category: ProjectCategory; label: string; files: string[] }[] = [
  {
    category: "Kitchen",
    label: "Modular Kitchen",
    files: [
      "WhatsApp Image 2026-11-10 at 8.37.46 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.39.37 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.40.02 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.40.03 PM.jpeg",
    ],
  },
  {
    category: "Mandir",
    label: "Sacred Mandir",
    files: ["WhatsApp Image 2026-11-10 at 8.40.02 PM.jpeg"],
  },
  {
    category: "Table",
    label: "Dining & Table",
    files: ["WhatsApp Image 2026-11-10 at 8.37.55 PM (2).jpeg"],
  },
  {
    category: "TV_Decor",
    label: "TV & Wall Decor",
    files: [
      "WhatsApp Image 2026-11-10 at 8.37.55 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.40.01 PM.jpeg",
    ],
  },
  {
    category: "Wardrobe",
    label: "Custom Wardrobe",
    files: [
      "WhatsApp Image 2026-11-10 at 8.37.47 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.37.55 PM.jpeg",
    ],
  },
  {
    category: "Sofa",
    label: "Custom Sofa",
    files: [
      "WhatsApp Image 2026-11-10 at 8.41.01 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.02 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.02 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.03 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.03 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.03 PM (3).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.03 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.04 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.04 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.04 PM (3).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.04 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.05 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.05 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.05 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.06 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.06 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.06 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.07 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.07 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.08 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.09 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.09 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.09 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.10 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.10 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.11 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.12 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.12 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.12 PM (3).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.12 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.13 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.13 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.13 PM (3).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.13 PM.jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.14 PM (1).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.14 PM (2).jpeg",
      "WhatsApp Image 2026-11-10 at 8.41.14 PM.jpeg",
    ],
  },
];

// Interleave categories slightly or keep all 47 well-indexed so initial hologram view displays variety upfront
const allItems: CompletedProjectItem[] = [];

rawSamples.forEach((group) => {
  group.files.forEach((file, idx) => {
    const isMandir = group.category === "Mandir";
    allItems.push({
      id: `${group.category.toLowerCase()}-${idx + 1}`,
      title: `${group.label} #${String(idx + 1).padStart(2, "0")}`,
      category: group.category,
      categoryLabel: group.label,
      image: `/Product_samples/${group.category}/${encodeURIComponent(file)}`,
      customizable: !isMandir,
      tag: isMandir ? "Readymade Sanctum" : "Handmade & Customisable",
    });
  });
});

// Interleave non-sofa highlights at the beginning so the initial hologram showcase immediately shows Kitchen, Mandir, TV_Decor, Wardrobe, Table alongside Sofas, while containing all 47 items
const nonSofas = allItems.filter((item) => item.category !== "Sofa");
const sofas = allItems.filter((item) => item.category === "Sofa");

const interleaved: CompletedProjectItem[] = [];
const maxLen = Math.max(nonSofas.length, sofas.length);
for (let i = 0; i < maxLen; i++) {
  if (i < nonSofas.length) interleaved.push(nonSofas[i]);
  if (i * 3 < sofas.length) interleaved.push(sofas[i * 3]);
  if (i * 3 + 1 < sofas.length) interleaved.push(sofas[i * 3 + 1]);
  if (i * 3 + 2 < sofas.length) interleaved.push(sofas[i * 3 + 2]);
}

export const completedProjects: CompletedProjectItem[] = interleaved;

export const projectCategoryFilters: {
  key: "All" | ProjectCategory;
  label: string;
  count: number;
}[] = [
  { key: "All", label: "All Projects", count: allItems.length },
  {
    key: "Sofa",
    label: "Sofas & Deewans",
    count: allItems.filter((i) => i.category === "Sofa").length,
  },
  {
    key: "Kitchen",
    label: "Modular Kitchens",
    count: allItems.filter((i) => i.category === "Kitchen").length,
  },
  {
    key: "Wardrobe",
    label: "Wardrobes",
    count: allItems.filter((i) => i.category === "Wardrobe").length,
  },
  {
    key: "TV_Decor",
    label: "TV & Wall Units",
    count: allItems.filter((i) => i.category === "TV_Decor").length,
  },
  {
    key: "Table",
    label: "Tables",
    count: allItems.filter((i) => i.category === "Table").length,
  },
  {
    key: "Mandir",
    label: "Readymade Mandir",
    count: allItems.filter((i) => i.category === "Mandir").length,
  },
];
