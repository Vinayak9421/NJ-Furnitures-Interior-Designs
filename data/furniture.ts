export interface FurnitureCollection {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  framesPath: string;
  totalFrames: number;
  frameExtension: string;
  themeColor: string;
  gradient: string;
  dimensions: string;
  materials: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  craftsmanshipSection: { title: string; description: string; imageAlt: string };
  sustainabilitySection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    specifications: string[];
    deliveryPromise: string;
    warrantyPolicy: string;
  };
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: "Sofas" | "Beds" | "Mattresses" | "Dining";
  price: string;
  numericPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  alt: string;
  spotlight?: boolean;
  tag?: string;
  dimensions?: string;
  finish?: string;
}

export const collections: FurnitureCollection[] = [
  {
    id: "signature-lounge",
    name: "The Sovereign Lounge",
    subName: "Sculpted comfort.",
    price: "₹1,45,000",
    description: "Solid American Walnut - Full-Grain Italian Leather - Ergonomic Architecture",
    framesPath: "/Hero-frames",
    totalFrames: 250, // Configured to match the exact 250 frames in Hero-frames
    frameExtension: "jpg",
    themeColor: "#C8A97E",
    gradient: "linear-gradient(135deg, #1C1917 0%, #292524 100%)",
    dimensions: "W 220cm x D 95cm x H 78cm",
    materials: ["Kiln-Dried Walnut", "Aniline Leather", "Brushed Brass"],
    stats: [
      { label: "Timber", val: "100% FSC" },
      { label: "Warranty", val: "15 Yrs" },
      { label: "Crafted", val: "By Hand" }
    ],
    section1: { title: "Architectural Form.", subtitle: "Designed to anchor modern living spaces." },
    section2: { title: "Precision Joinery.", subtitle: "Seamless mortise-and-tenon construction carved from solid hardwood." },
    section3: { title: "Tactile Luxury.", subtitle: "Upholstered in breathable, buttery-soft full-grain leather that patinas with age." },
    section4: { title: "Built for Generations.", subtitle: "Heirloom durability meets timeless minimalist silhouettes." },
    craftsmanshipSection: {
      title: "Mastery in Every Grain",
      description: "Each piece is hand-finished by master artisans over 60 hours. We select timber for its striking natural grain patterns and treat it with organic plant oils to preserve its raw, tactile warmth.",
      imageAlt: "Close-up of Walnut Joinery and Upholstery"
    },
    sustainabilitySection: {
      title: "Consciously Sourced",
      description: "Every tree used in our workshop is ethically harvested from FSC-certified forests. We use zero-VOC adhesives and natural latex cushioning to keep your indoor air pure."
    },
    buyNowSection: {
      price: "₹1,45,000",
      unit: "including white-glove installation",
      specifications: ["Custom Upholstery Available", "Kiln-Dried Frame", "White-Glove Delivery"],
      deliveryPromise: "Delivered and assembled in your room of choice within 14 days across major cities.",
      warrantyPolicy: "15-Year Structural Warranty & 30-Day Home Trial."
    }
  },
  {
    id: "nordic-dining",
    name: "Aethelgard Dining Table",
    subName: "Gather in style.",
    price: "₹98,000",
    description: "Smoked Oak - Cantilevered Steel Base - Seats 8 Comfortably",
    framesPath: "/Hero-frames",
    totalFrames: 250,
    frameExtension: "jpg",
    themeColor: "#A8A29E",
    gradient: "linear-gradient(135deg, #27272A 0%, #18181B 100%)",
    dimensions: "L 240cm x W 105cm x H 75cm",
    materials: ["European Smoked Oak", "Matte Black Steel", "Natural Oil Finish"],
    stats: [
      { label: "Capacity", val: "8-10" },
      { label: "Slab", val: "45mm" },
      { label: "Finish", val: "Zero-VOC" }
    ],
    section1: { title: "The Centerpiece.", subtitle: "Engineered for unforgettable conversations." },
    section2: { title: "Floating Silhouette.", subtitle: "Chamfered edges create an effortlessly light profile from every angle." },
    section3: { title: "Raw Resilience.", subtitle: "Protected with a matte hardwax oil that resists spills, heat, and daily wear." },
    section4: { title: "Minimalist Perfection.", subtitle: "Precision joinery meets timeless architectural proportion." },
    craftsmanshipSection: {
      title: "Monolithic Strength",
      description: "Crafted from continuous-stave European oak slabs, balanced atop a precision-welded architectural steel substructure that eliminates leg clutter.",
      imageAlt: "Aethelgard Dining Table Edge Detail"
    },
    sustainabilitySection: {
      title: "Zero-Waste Millwork",
      description: "Offcuts from our dining slabs are repurposed into smaller home accessories, ensuring 100% timber utilization in our facility."
    },
    buyNowSection: {
      price: "₹98,000",
      unit: "table only (chairs customizable)",
      specifications: ["Spill-Resistant Coating", "Leveling Glides Included", "Custom Sizing"],
      deliveryPromise: "White-glove assembly included. Shipped in plastic-free protective crating.",
      warrantyPolicy: "15-Year Structural Guarantee."
    }
  }
];

export const newArrivals: CatalogProduct[] = [
  {
    id: "krokus-oak-chair",
    name: "KROKUS OAK CHAIR",
    category: "Dining",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.8,
    reviewsCount: 300,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLEAntwkgwffdnbCv8VVdVc9AOjbD2YTdY7J-DfEUW0xeQah0p3L_fC_krlrYqCWbISBlRjmjXcMsmYPBOSIyex0CzYe5eM-SAI30tiVk60ZD3dQD95kCavSlkvLaH8JOC2KZH0qiiuvzJ56xaknl96bhwkiE2adNghSF3C5bbLfBne4ZthSQQcFWfFKcbMz7MV9kSAC-AvfIixHW-ncERJ46MqbifGIgh5QbeG5c",
    alt: "Handcrafted Scandinavian solid white oak dining chair with curved architectural backrest",
    finish: "Natural Brushed Oak",
    dimensions: "W 54cm x D 56cm x H 78cm"
  },
  {
    id: "modular-linen-ottoman",
    name: "MODULAR LINEN OTTOMAN",
    category: "Sofas",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 412,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCbjmIqRAJYcB_0mS5ubm06ILWIeARnxX_JVDpwI3LYTfviP0TJdXk6-z_qFZ--NlxKXVFcdKqMXZOjCY0oKInyQ5Vch9CgQskE4-Z9olXfDbaWjdlWntZVINn8BSzCua-BnQRW-H61CY5i26KaVSIxiiAl_uE57F6Rk5CKDsXNLvA_HT09091NmLwcE8O9PIk_LJcSN4q2o7ZfVV8lQKYhC5ju4fRb5gZhMXzNdw",
    alt: "Modern minimalist modular low ottoman in unbleached oatmeal linen",
    spotlight: true,
    tag: "Spotlight",
    finish: "Oatmeal Belgian Linen",
    dimensions: "W 90cm x D 90cm x H 42cm"
  },
  {
    id: "solvig-nordic-bench",
    name: "SOLVIG NORDIC BENCH",
    category: "Dining",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.8,
    reviewsCount: 198,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsCNhh96iUGsm0oYITRMux5KYlnjwMq2wJgXHW-bc9nr6fFXDKJJ7IN7aZV426qAG-zapcy9dz2BUSGIxgykIKatnzX900Hrr2RiW3SkqD7ptwK6nANQzdBkHA_HR8rafnrOzKCgw0U9WNEO_nfQTN9FKd0GOiVW2bRLjL25NR3SURuuh_sQRTEaBjzwhY4LSArZz0VYK5Pfy2cfdFbT1fL-MDzN8xPMPCO-ZJWic",
    alt: "Minimalist solid ash Nordic entryway bench with paper cord woven seat",
    finish: "European Ash & Danish Cord",
    dimensions: "W 120cm x D 40cm x H 46cm"
  },
  {
    id: "aalto-coffee-table",
    name: "AALTO COFFEE TABLE",
    category: "Dining",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 274,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrfrXy978mcMh58_jPkBgW6MUOkdjggShkZIA5H93dMfMKfv5Ei-xhOVImt3WUKi-suOG5bWWzgDyo3XSTOGSfiUOjZ06-rkG7u_32sXetD3k7ufuPth7RS6Y2eLH61V1z3fLmziLiXIUVMyJ_cfFtINCBBMam6wUg31cIYzWa3QYR-CSImk33dRcb5CYkwv4LLI_dbMtKlAOh2v8DRsKNi6_oFRH9pKSiwzj6-Cw",
    alt: "Sculptural organic round low coffee table in solid smoked walnut",
    finish: "Smoked American Walnut",
    dimensions: "Ø 100cm x H 38cm"
  }
];

export const allProducts: CatalogProduct[] = [
  {
    id: "norden-lounge-sofa",
    name: "NORDEN LOUNGE SOFA",
    category: "Sofas",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 420,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcSVIm3oyRcu9-4QChew7weQF4WgQYGOW-C_-WEPXsGz9sHfynT3iB7uW1W12TwZ_Ql9ctoBwxihmdytfiSs_Cf4J7OlYn76B1BuEa7PD195PlavAfOq0_BIvGB7SO0-Tsvm9YgYOLhq7VxXDKUtfXPxAmE9wQ2VLgR1J970MVzPP8UUOvpR7BCEo8CqIdHabXw1C_0qu6Hl6UHRiDVUcWPDLXMKM7fsaF-xw9QOs",
    alt: "Three-seater minimalist Scandinavian sofa in tactile bouclé with solid oak plinth",
    finish: "Chalk Bouclé & White Oak",
    dimensions: "W 230cm x D 98cm x H 76cm"
  },
  {
    id: "arko-dining-table",
    name: "ARKO DINING TABLE",
    category: "Dining",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.8,
    reviewsCount: 185,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBiinnxZyJUl737YU_Q8vJJz49s0_FtL71lWpguYacX-QHpCCmveGE7VJpBXQpvd2l7YqqiOuQ8qpByk-fZG2rr91w36I2dD-tpIYVdL4opX3F0zrec6BxUcnXgyQ1-IvX3GL67qUFqfplpolA4BeHHjA0vfmrH_R8Q_QHc1KC0072Ki-_VJq6DYvWvqLIrzK8iYYnU1ld9M6E6VPEXhJfJLVG5_X4tGp2t8krIIo",
    alt: "Solid white oak dining table with rounded rectangular top and architectural trestle legs",
    finish: "Oiled Solid White Oak",
    dimensions: "L 220cm x W 95cm x H 75cm"
  },
  {
    id: "skagen-oak-bedstead",
    name: "SKAGEN OAK BEDSTEAD",
    category: "Beds",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 240,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy86I5N482Beq_kUe-tFSTPWM-ScmayJTt_11g0rJakguFiur2vhaE5nRc-Q4QVBktgslfiwCkiG2bpW0PqH7RIYMCNiQsP9IODx2QJAMIbBEBRTNQ7VDd5DTqtTJT3B2lQ17y3Zs79k44aU0qzKrTR4jaHzopKKPX7Qgl_HlEhSnb7E02R4NaPOnNE1v-vo8coWvsrjUXupcPHGcemmDcVLIhPcNYGwkx8zErxb8",
    alt: "Japandi platform low bed frame from brushed oak with integrated floating shelves",
    finish: "Brushed Nordic Oak",
    dimensions: "King: W 200cm x L 220cm x H 85cm"
  },
  {
    id: "lumen-sculpted-bench",
    name: "LUMEN SCULPTED BENCH",
    category: "Dining",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.7,
    reviewsCount: 110,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRHSdqtCWALMtHuTn4cYw7kmMsP_cHu-bBlu-EHyisUQ7KdQE-yBCWFiaJ9NhpiERdm3tdG_E7GCc08pAr0ex0Yt0H-pvpRVo0cpRcPFYlVsoyAV1mjWx5PNoDS11iPH0pKDy43DTnj_KK6J4iKu-ZRi5IuNXxe3TW0tF6J8g74GsLiXelq-Jky61zrGG3pZWVvAlxaY8uhtMWdV0dtgXhRc4eS5Z72fsYvI1Xfwk",
    alt: "Architectural timber bench carved from sustainably sourced European ash",
    finish: "Natural Solid Ash",
    dimensions: "W 140cm x D 38cm x H 44cm"
  },
  {
    id: "vara-low-nightstand",
    name: "VARA LOW NIGHTSTAND",
    category: "Beds",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.8,
    reviewsCount: 95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBN83svzbIc4FVRFihDpNXm4Fg_0OvQuhJufF7YlyOyAhUH7YlkaY2Ki6suUvSaxGmLAUVHaBu1HxzdZk0INrP-jdwno9CySm1G4eouxO2UmE-mPUsob9-_hKuvbmSFCBtfQFEiHWJ4FCAxtVc5cF2FvLL0YzQ_Yo0H7OZmKGMyFjU1GhAihS_cfGtjVwBg1DUqXamDyyX6SbAoxV0a5nptIHeACd-V66gSpemJRbg",
    alt: "Blonde oak nightstand with seamless push-to-open drawer and soft rounded corners",
    finish: "Blonde Oak",
    dimensions: "W 50cm x D 42cm x H 45cm"
  },
  {
    id: "koppel-leather-armchair",
    name: "KOPPEL LEATHER ARMCHAIR",
    category: "Sofas",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 315,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBePyRnTG74Gmot6B9GAu08ian1KfU_HxqjCLpUm9TUt6kecc5tHDmqPUQto_sDqaKuNJ9wHt2Jd_asZQewY5plYoPKVSCyXIkhF1ppYouHpKXG87OOmNHiO-ZsXNcBkoVnFdAIsz7h-pOuP1NHXzvKCPwYlPNQD_XKt0uxe4DXaE5Z-FNN7S4efmpxMnHvryNfsJx2o-AXF5e1CpOeO96wjkc4koFa2dAzxCZFyVI",
    alt: "Architectural lounge armchair with cognac aniline saddle leather sling over oiled walnut frame",
    finish: "Cognac Leather & Walnut",
    dimensions: "W 76cm x D 82cm x H 74cm"
  },
  {
    id: "serena-latex-mattress",
    name: "SERENA NATURAL LATEX MATTRESS",
    category: "Mattresses",
    price: "Custom Quote",
    numericPrice: 0,
    rating: 4.9,
    reviewsCount: 160,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcSVIm3oyRcu9-4QChew7weQF4WgQYGOW-C_-WEPXsGz9sHfynT3iB7uW1W12TwZ_Ql9ctoBwxihmdytfiSs_Cf4J7OlYn76B1BuEa7PD195PlavAfOq0_BIvGB7SO0-Tsvm9YgYOLhq7VxXDKUtfXPxAmE9wQ2VLgR1J970MVzPP8UUOvpR7BCEo8CqIdHabXw1C_0qu6Hl6UHRiDVUcWPDLXMKM7fsaF-xw9QOs",
    alt: "100% Organic certified natural Dunlop latex mattress with quilted unbleached organic cotton cover",
    finish: "Organic Cotton & Natural Latex",
    dimensions: "King: 180cm x 200cm x 26cm"
  }
];

