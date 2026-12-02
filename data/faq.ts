export interface FaqItem {
  id: string;
  category: "Custom Furniture" | "Readymade Mandirs" | "Interiors & Process" | "Warranty & Delivery";
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "custom-vs-readymade",
    category: "Readymade Mandirs",
    question: "Which NJ Furniture products are readymade and which are customisable?",
    answer:
      "At NJ Furniture, only our handcrafted wooden Pooja Mandirs are offered as readymade units ready for quick dispatch. Every other product — including sofas, sofa-cum-beds, deewans, dining tables, beds, modular kitchens, wardrobes, and fluted TV wall panels — is 100% handmade and customisable to your room dimensions, timber finish, and upholstery preference.",
  },
  {
    id: "custom-pricing-quotes",
    category: "Custom Furniture",
    question: "How do I get a price quote for custom furniture or home interiors?",
    answer:
      "Because all furniture (excluding our readymade Mandirs) and interior projects are built to your exact size, timber grade, hardware, and fabric selection, we provide personalised factory-direct quotes rather than fixed tag prices. Submit your name, email, phone number, and location in our Contact Us form to receive a tailored workshop estimate within 24 hours.",
  },
  {
    id: "timbers-and-materials",
    category: "Custom Furniture",
    question: "What wood and upholstery materials does NJ Furniture use?",
    answer:
      "We craft our furniture using 100% FSC-certified kiln-dried seasoned hardwoods (including Solid Teak, American Walnut, and European Oak), high-density 40+ foam cushioning, breathable velvet, Belgian linen, bouclé, and full-grain leatherette, paired with zero-VOC plant wax finishes and solid brushed brass fittings.",
  },
  {
    id: "turnkey-interior-renovation",
    category: "Interiors & Process",
    question: "Do you handle complete home renovations alongside loose furniture?",
    answer:
      "Yes. With over 890 furniture pieces built, 5,232 happy clients, and 43 homes renovated, NJ Furniture delivers complete turnkey interior renovations. Our in-house workshop fabricates modular kitchens, floor-to-ceiling sliding wardrobes, study units, and LED-backlit fluted TV decor walls alongside custom living room seating.",
  },
  {
    id: "mandir-features-delivery",
    category: "Readymade Mandirs",
    question: "What features are included in your Readymade Pooja Mandirs?",
    answer:
      "Our readymade Mandirs are carved from seasoned hardwood with intricate peacock and traditional shikhara detailing, dual concealed prasad storage drawers, a pull-out diya tray, solid brass bells/knobs, and warm 3000K backlit sanctum lighting — delivered ready to place and worship with zero waiting time.",
  },
  {
    id: "warranty-and-installation",
    category: "Warranty & Delivery",
    question: "What warranty and delivery support does NJ Furniture provide?",
    answer:
      "Every custom-built furniture frame is backed by up to a 15-year structural joinery warranty. We provide doorstep delivery, room-of-choice placement, and white-glove on-site installation by our trained craftsmen across Mumbai, Navi Mumbai, Thane, Pune, and surrounding regions.",
  },
];
