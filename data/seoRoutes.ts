import { ProjectCategory } from "./completedProjects";

export interface CollectionHub {
  slug: string;
  categoryKey: ProjectCategory | "Dining_Beds";
  title: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  description: string;
  customizabilityNote: string;
  highlights: string[];
  keywords: string[];
}

export interface LocationHub {
  slug: string;
  city: string;
  regionLabel: string;
  deliveryWindow: string;
  measurementOffer: string;
  headline: string;
  intro: string;
  popularServices: string[];
  neighborhoods: string[];
}

export interface GuideArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  sections: {
    heading: string;
    body: string;
  }[];
  relatedCollectionSlug: string;
}

export const collectionHubs: CollectionHub[] = [
  {
    slug: "sofas",
    categoryKey: "Sofa",
    title: "Handmade Customisable Sofas, Sectionals & Sofa-cum-Beds",
    shortTitle: "Custom Sofas & Deewans",
    eyebrow: "Custom Living Room Seating",
    headline: "Sofas & Sofa-cum-Beds Tailored to Your Room",
    description:
      "Explore 37 real NJ Furniture workshop installations including L-shaped velvet sectionals, channel-tufted couches, Chesterfield sofas, and solid-wood pull-out deewans — all 100% handmade and customisable to your space.",
    customizabilityNote:
      "100% Handmade & Customisable — choose seat depth, L-orientation, high-density foam firmness, pull-out bed mechanism, and velvet, bouclé, or chenille upholstery.",
    highlights: [
      "Kiln-dried solid hardwood internal framing with 15-year structural warranty",
      "Convertible sofa-cum-bed pull-outs and hydraulic storage options",
      "Over 100+ stain-resistant velvet, linen, and suede-touch upholstery swatches",
      "Built directly in our workshop with room-of-choice installation",
    ],
    keywords: [
      "custom L shaped sofa",
      "wooden sofa cum bed",
      "custom Chesterfield sofa",
      "handmade sofa maker",
    ],
  },
  {
    slug: "readymade-mandirs",
    categoryKey: "Mandir",
    title: "Readymade Hand-Carved Pure Timber Pooja Mandirs",
    shortTitle: "Readymade Mandirs",
    eyebrow: "The Sacred Sanctum • Ready to Dispatch",
    headline: "Readymade Carved Wooden Mandirs for Modern & Traditional Homes",
    description:
      "Our only readymade collection: handcrafted pure seasoned teak wood Pooja Mandirs featuring peacock carvings, traditional shikhara arches, concealed prasad drawers, brass knobs, and warm 3000K backlit glow.",
    customizabilityNote:
      "Readymade & Ready to Ship — carefully pre-crafted in standard sacred proportions for quick doorstep dispatch without workshop waiting time.",
    highlights: [
      "Carved from 100% seasoned termite-resistant hardwood",
      "Dual pull-out prasad storage drawers + smooth diya tray",
      "Pre-fitted warm 3000K backlit sanctum illumination & brass fittings",
      "Protective packaging and safe home placement included",
    ],
    keywords: [
      "readymade wooden mandir",
      "teak wood pooja mandir",
      "carved home temple India",
      "backlit pooja mandir",
    ],
  },
  {
    slug: "modular-kitchens",
    categoryKey: "Kitchen",
    title: "Modular Kitchens & Granite Counter Interior Design",
    shortTitle: "Modular Kitchens",
    eyebrow: "Turnkey Kitchen Architecture",
    headline: "Precision Modular Kitchens Built for Daily Indian Cooking",
    description:
      "View real NJ Furniture kitchen installations featuring moisture-resistant marine ply carcasses, glossy sage and ivory acrylic shutters, black granite platforms, overhead glass display cabinets, and under-cabinet LED strips.",
    customizabilityNote:
      "100% Customised to Site Measurements — tailored L-shaped, parallel, and U-shaped layouts engineered for heavy Indian cookware.",
    highlights: [
      "BWR / Marine-grade waterproof plywood internal boxes",
      "Soft-close tandem drawers, tall pantry pull-outs, and corner carousels",
      "High-gloss acrylic, matte PU, and scratch-resistant laminate finishes",
      "Free site laser measurement and 3D layout planning",
    ],
    keywords: [
      "modular kitchen design",
      "acrylic modular kitchen",
      "turnkey kitchen renovation",
      "custom kitchen carpentry",
    ],
  },
  {
    slug: "custom-wardrobes",
    categoryKey: "Wardrobe",
    title: "Custom Sliding Wardrobes & Integrated Study Units",
    shortTitle: "Custom Wardrobes",
    eyebrow: "Bedroom Storage Systems",
    headline: "Floor-to-Ceiling Wardrobes Tailored to Every Wall",
    description:
      "From full-height mirrored sliding door wardrobes to dual-tone laminate wardrobes paired with study desks and overhead lofts, our custom cabinetry maximizes every inch of bedroom space.",
    customizabilityNote:
      "100% Customisable Interiors — tailor hanging rods, locker drawers, saree trays, mirror bands, and integrated study counters.",
    highlights: [
      "Smooth heavy-duty sliding channels & soft-close European hinges",
      "Custom inner zoning for formal wear, folded linen, and valuables",
      "Seamless loft extension up to ceiling height with zero dust gaps",
      "Available in matte laminates, fluted acrylic, and tinted glass",
    ],
    keywords: [
      "sliding mirror wardrobe",
      "custom bedroom wardrobe",
      "wardrobe with study table",
      "floor to ceiling wardrobe",
    ],
  },
  {
    slug: "tv-units-wall-decor",
    categoryKey: "TV_Decor",
    title: "Fluted TV Units, LED Cove Panels & Wall Decor",
    shortTitle: "TV Units & Wall Decor",
    eyebrow: "Living Room Focal Architecture",
    headline: "Fluted Charcoal Panels & Floating Media Consoles",
    description:
      "Transform plain living room walls into architectural highlights with vertical fluted louvers, warm recessed LED strip lighting, brushed brass inlays, and curved floating TV consoles with concealed wire routing.",
    customizabilityNote:
      "100% Site-Tailored Execution — scaled precisely to your TV screen size, wall width, and ambient lighting circuit.",
    highlights: [
      "Concealed cable management channels for clean minimalist styling",
      "Warm 3000K recessed LED cove illumination behind fluted louvers",
      "Curved floating drawers and open backlit display niches",
      "Matches adjacent sofa upholstery and dining wood tones",
    ],
    keywords: [
      "fluted TV unit design",
      "LED wall paneling living room",
      "floating TV console",
      "modern TV wall decor",
    ],
  },
  {
    slug: "dining-tables-beds",
    categoryKey: "Dining_Beds",
    title: "Solid Wood Dining Tables, Japandi Beds & Natural Mattresses",
    shortTitle: "Dining Tables & Beds",
    eyebrow: "Heirloom Timber Craft",
    headline: "Architectural Dining Tables, Platform Beds & Organic Sleep",
    description:
      "Handcrafted European oak dining tables, marble-top island counters, solid ash benches, low Japandi bedsteads, and certified natural latex mattresses crafted for multi-generational homes.",
    customizabilityNote:
      "100% Customisable Sizing — choose 4-seater to 10-seater dining lengths, King or Queen bed dimensions, and hydraulic storage lifts.",
    highlights: [
      "Continuous-stave kiln-dried walnut, white oak, and ash timber",
      "Spill-resistant zero-VOC hardwax oil and matte natural finishes",
      "Interlocking mortise-and-tenon joinery tested for heavy daily load",
      "Ergonomic natural Dunlop latex mattresses with organic cotton covers",
    ],
    keywords: [
      "solid oak dining table",
      "Japandi low platform bed",
      "custom dining table maker",
      "natural latex mattress",
    ],
  },
];

export const locationHubs: LocationHub[] = [
  {
    slug: "mumbai",
    city: "Mumbai",
    regionLabel: "South Mumbai, Western & Central Suburbs",
    deliveryWindow: "7–18 Days Custom • 48 Hours Readymade Mandir",
    measurementOffer: "Complimentary On-Site Home Measurement & Swatch Visit",
    headline: "Custom Furniture & Turnkey Interiors in Mumbai",
    intro:
      "Serving apartments, sea-facing residences, and compact city homes across Bandra, Andheri, Powai, Dadar, Worli, Borivali, and South Mumbai with space-smart handmade furniture, readymade teak Mandirs, and complete home renovations.",
    popularServices: [
      "Space-saving hydraulic sofa-cum-beds for 2BHK & 3BHK apartments",
      "Full turnkey modular kitchens & sliding mirror wardrobes",
      "Readymade backlit wooden Mandirs delivered ready to worship",
    ],
    neighborhoods: ["Andheri", "Bandra", "Powai", "Borivali", "Dadar", "Worli", "Chembur"],
  },
  {
    slug: "navi-mumbai",
    city: "Navi Mumbai",
    regionLabel: "Vashi, Nerul, Seawoods, Kharghar & Ulwe",
    deliveryWindow: "5–14 Days Custom • 48 Hours Readymade Mandir",
    measurementOffer: "Free Home Consultation & Fabric Sample Drop-Off",
    headline: "Custom Sofas, Wardrobes & Modular Kitchens in Navi Mumbai",
    intro:
      "Direct workshop pricing and white-glove installation across Navi Mumbai nodes. Whether furnishing a newly handed-over flat in Ulwe or renovating a family home in Vashi and Seawoods, every piece fits your floor plan accurately.",
    popularServices: [
      "L-shaped velvet & suede sectionals built to exact living room corners",
      "Fluted charcoal TV wall units with warm LED cove lighting",
      "End-to-end 2BHK and 3BHK wooden interior packages",
    ],
    neighborhoods: ["Vashi", "Nerul", "Seawoods", "Kharghar", "Airoli", "Ulwe", "Belapur"],
  },
  {
    slug: "thane",
    city: "Thane",
    regionLabel: "Ghodbunder Road, Majiwada, Hiranandani & Pokhran",
    deliveryWindow: "7–14 Days Custom • Same-Week Readymade Mandir",
    measurementOffer: "Complimentary Laser Wall Measurement across Thane West & East",
    headline: "Handcrafted Home Furniture & Interior Renovations in Thane",
    intro:
      "Bringing workshop-direct solid hardwood craftsmanship and modern Indian interiors to Thane homeowners. From plush family lounges to custom floor-to-ceiling wardrobes and readymade Mandirs, we renovate homes to remember.",
    popularServices: [
      "Teak & walnut wood deewans and multi-seater family sofas",
      "Acrylic modular kitchens with tall pantry & granite counters",
      "Readymade peacock-carved pure timber Pooja Mandirs",
    ],
    neighborhoods: ["Majiwada", "Ghodbunder Road", "Hiranandani Estate", "Pokhran Road", "Kolshet"],
  },
  {
    slug: "pune",
    city: "Pune",
    regionLabel: "Baner, Wakad, Koregaon Park, Kothrud & Kharadi",
    deliveryWindow: "10–21 Days Custom • Insured Intercity Dispatch",
    measurementOffer: "Video + In-Person Site Survey for Turnkey Homes in Pune",
    headline: "Handcrafted Solid Wood Furniture & Turnkey Interiors in Pune",
    intro:
      "Crafting spacious dining tables, Japandi oak bedsteads, custom lounge sofas, and readymade carved wooden Mandirs for modern villas and apartments across Pune.",
    popularServices: [
      "8-seater solid oak and walnut dining tables",
      "Custom velvet Chesterfield & modern channel-tufted sectionals",
      "Readymade wooden Mandirs shipped safely in protective crating",
    ],
    neighborhoods: ["Baner", "Wakad", "Kothrud", "Koregaon Park", "Kharadi", "Viman Nagar"],
  },
  {
    slug: "panvel",
    city: "Panvel",
    regionLabel: "New Panvel, Kalamboli, Kamothe & Palaspe",
    deliveryWindow: "5–12 Days Custom • 48 Hours Readymade Mandir",
    measurementOffer: "Direct Workshop Consultation & Free Measurement",
    headline: "Factory-Direct Furniture & Interior Workshop Serving Panvel",
    intro:
      "Enjoy direct factory craftsmanship with zero showroom middleman markups across Panvel, Kamothe, and Kalamboli. Custom sofas, modular kitchens, wardrobes, and readymade Mandirs built to last for generations.",
    popularServices: [
      "Factory-direct custom sofas and sofa-cum-beds",
      "Complete flat carpentry: wardrobes, lofts, kitchens & TV units",
      "Readymade teak wood Mandirs with warm backlit sanctum",
    ],
    neighborhoods: ["New Panvel", "Kamothe", "Kalamboli", "Karanjade", "Taloja"],
  },
  {
    slug: "mira-bhayandar",
    city: "Mira-Bhayandar",
    regionLabel: "Mira Road, Bhayandar, Vasai & Virar Corridor",
    deliveryWindow: "7–16 Days Custom • Fast Readymade Dispatch",
    measurementOffer: "Doorstep Swatch Selection & Site Survey",
    headline: "Custom Living Furniture & Kitchen Renovations in Mira-Bhayandar",
    intro:
      "Smart storage beds, compact pull-out deewans, sliding wardrobes, and glossy modular kitchens designed specifically for efficient space utilization across Mira Road, Bhayandar, Vasai, and Virar.",
    popularServices: [
      "Convertible guest-friendly sofa-cum-beds and storage beds",
      "Mirrored sliding wardrobes maximizing compact bedrooms",
      "Readymade hand-carved timber Mandirs with prasad drawers",
    ],
    neighborhoods: ["Mira Road East", "Bhayandar", "Vasai West", "Virar", "Dahisar"],
  },
];

export const guideArticles: GuideArticle[] = [
  {
    slug: "readymade-mandir-vs-custom-furniture",
    category: "Buyer Guide",
    title: "Readymade Mandirs vs. Customised Furniture: What Should You Choose?",
    summary:
      "At NJ Furniture, only our pure timber Pooja Mandirs are readymade for immediate placement, while all sofas, kitchens, wardrobes, and tables are handmade and customisable to your room dimensions.",
    readTime: "4 min read",
    relatedCollectionSlug: "readymade-mandirs",
    sections: [
      {
        heading: "Why Our Pooja Mandirs Are Readymade",
        body: "Sacred home temples require precise traditional proportions, intricate peacock and arch wood carvings, concealed diya trays, and pre-fitted 3000K backlit panels. Keeping our signature Mandirs pre-engineered ensures crisp carving symmetry and instant doorstep dispatch without multi-week wait times.",
      },
      {
        heading: "Why Sofas, Wardrobes & Kitchens Are 100% Customisable",
        body: "Every living room, bedroom wall, and kitchen layout differs by inches. Making sofas, sectionals, wardrobes, TV units, and modular kitchens customisable ensures zero awkward dead space, exact plug-point cutouts, and upholstery matched to your wall palette.",
      },
      {
        heading: "How to Order Both Together",
        body: "When renovating your home, you can reserve a readymade Mandir right away while our team visits for laser measurements to fabricate your custom sofa, kitchen, and wardrobe suite.",
      },
    ],
  },
  {
    slug: "sofa-cum-bed-buying-guide-indian-homes",
    category: "Sofa Engineering",
    title: "How to Choose the Best Sofa-cum-Bed for Indian Homes",
    summary:
      "Solid kiln-dried hardwood framing, 40-density seating foam, and smooth pull-out channels make modern wooden and upholstered sofa-cum-beds ideal for daily family lounging and overnight guests.",
    readTime: "5 min read",
    relatedCollectionSlug: "sofas",
    sections: [
      {
        heading: "Check the Internal Frame Material",
        body: "Avoid cheap particle-board frames that loosen after a few pull-outs. Choose seasoned solid wood framing reinforced with mortise-and-tenon joinery for silent, creak-free daily conversion.",
      },
      {
        heading: "Wooden Deewan vs. Upholstered Pull-Out Sectional",
        body: "Traditional solid-wood armrest deewans offer timeless Indian durability and easy cushion-cover washing, while velvet or suede L-shaped pull-out sectionals give contemporary flats seamless lounger seating plus a hidden double bed.",
      },
      {
        heading: "Measure Open Clearance First",
        body: "Always leave at least 30 inches of walkway clearance in front of your coffee table zone when the pull-out bed deck is extended.",
      },
    ],
  },
  {
    slug: "modular-kitchen-acrylic-vs-laminate-guide",
    category: "Kitchen Architecture",
    title: "Acrylic vs. Laminate Modular Kitchens: Durability, Cleaning & Cost",
    summary:
      "Acrylic kitchen shutters deliver mirror-like depth and easy wipe-down shine for bright apartments, while textured matte laminates resist scratches and everyday heavy family cooking.",
    readTime: "4 min read",
    relatedCollectionSlug: "modular-kitchens",
    sections: [
      {
        heading: "Marine Plywood Carcass Comes First",
        body: "Regardless of shutter style, the carcass behind your sink and hob should always use moisture-resistant BWR/marine plywood to withstand humidity and spills.",
      },
      {
        heading: "Why Homeowners Love Sage & Ivory Acrylic",
        body: "High-gloss acrylic reflects natural daylight and under-cabinet LED strips, making compact parallel and L-shaped Indian kitchens feel noticeably wider and brighter.",
      },
      {
        heading: "Soft-Close Hardware & Granite Pairing",
        body: "Pair heavy-duty soft-close drawer channels with dense black granite platforms for effortless maintenance against turmeric, oil, and hot cookware.",
      },
    ],
  },
  {
    slug: "seasoned-teak-and-american-walnut-wood-guide",
    category: "Timber & Materials",
    title: "Seasoned Teak, American Walnut & European Oak: Timber Selection Guide",
    summary:
      "Kiln-dried solid hardwoods resist monsoon humidity warping and borer damage while developing rich grain patina over decades with zero-VOC plant wax care.",
    readTime: "5 min read",
    relatedCollectionSlug: "dining-tables-beds",
    sections: [
      {
        heading: "Why Kiln-Drying Matters",
        body: "Unseasoned green timber shrinks and cracks as indoor humidity shifts between summer and monsoon. Kiln-drying stabilizes moisture content before joinery begins.",
      },
      {
        heading: "Teak & Walnut for Sacred & Statement Pieces",
        body: "Teak excels in carved Mandirs and solid-wood sofa-cum-beds thanks to its natural protective oils, while American Walnut and White Oak anchor dining tables and minimalist platform beds.",
      },
    ],
  },
  {
    slug: "fluted-tv-unit-and-wall-paneling-ideas",
    category: "Interior Design",
    title: "Designing Fluted TV Units & Backlit Feature Walls That Elevate Living Rooms",
    summary:
      "Combining vertical fluted wood or charcoal louvers, concealed cable channels, and warm 3000K LED cove strips creates a clean focal wall without visual clutter.",
    readTime: "4 min read",
    relatedCollectionSlug: "tv-units-wall-decor",
    sections: [
      {
        heading: "Proportion the Panel to Your Viewing Distance",
        body: "Extend the fluted backdrop at least 18 to 24 inches wider than your television on both sides, paired with a floating drawer console to keep routers and set-top boxes hidden.",
      },
      {
        heading: "Warm Lighting Beats Harsh White Spotlights",
        body: "Warm 3000K recessed LED strips along the side louver edges cast gentle architectural shadows and reduce screen-glare eye strain at night.",
      },
    ],
  },
  {
    slug: "how-to-measure-room-for-l-shape-sofa-and-wardrobe",
    category: "Space Planning",
    title: "How to Measure Your Room Before Ordering a Custom Sofa or Wardrobe",
    summary:
      "Check doorway widths, elevator height, switchboard offsets, and window sills so custom handmade furniture and full-height wardrobes install cleanly in one visit.",
    readTime: "3 min read",
    relatedCollectionSlug: "custom-wardrobes",
    sections: [
      {
        heading: "Living Room L-Shape Sofa Checklist",
        body: "Measure both wall lengths, check balcony sliding-door swing clearance, and verify whether your sofa requires a left-hand or right-hand lounger chaise when facing it.",
      },
      {
        heading: "Bedroom Wardrobe Clearance Checklist",
        body: "For narrow walkways beside a queen or king bed, choose sliding mirror wardrobes over hinged shutters so you save 24 inches of door-swing floor space.",
      },
    ],
  },
];
