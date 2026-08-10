export interface RecyclableMaterial {
  id: string;
  name: string;
  description: string;
  category: string;
  iconName: "Wine" | "Box" | "Zap" | "Sparkles" | "Disc" | "Archive" | "Cpu";
  ctaText: string;
  badgeText?: string;
}

export const recyclablesData: RecyclableMaterial[] = [
  {
    id: "pet-bottles",
    name: "PET Bottles",
    description:
      "Clear and colored plastic beverage bottles, water containers, and PET packaging.",
    category: "Plastics",
    iconName: "Wine",
    ctaText: "Sell This Material",
    badgeText: "High Demand",
  },
  {
    id: "plastic",
    name: "Plastic",
    description:
      "HDPE containers, buckets, jugs, jerrycans, and general hard plastic waste.",
    category: "Plastics",
    iconName: "Archive",
    ctaText: "Sell This Material",
  },
  {
    id: "aluminium",
    name: "Aluminium",
    description:
      "Beverage cans, window frames, roofing sheets, and lightweight aluminium scrap.",
    category: "Metals",
    iconName: "Sparkles",
    ctaText: "Sell This Material",
    badgeText: "Top Rates",
  },
  {
    id: "scrap-metal",
    name: "Scrap Metal",
    description:
      "Heavy iron, steel bars, machinery parts, engine blocks, and industrial metals.",
    category: "Metals",
    iconName: "Disc",
    ctaText: "Sell This Material",
  },
  {
    id: "cartons",
    name: "Cartons & Paper",
    description:
      "Corrugated cardboard boxes, packaging paper, newspapers, and shredded paper.",
    category: "Paper",
    iconName: "Box",
    ctaText: "Sell This Material",
  },
  {
    id: "glass",
    name: "Glass",
    description:
      "Glass bottles, jars, and unbroken container glass ready for processing.",
    category: "Glass",
    iconName: "Wine",
    ctaText: "Sell This Material",
  },
  {
    id: "e-waste",
    name: "E-Waste",
    description:
      "Old electronics, circuit boards, computers, batteries, and home appliances.",
    category: "Electronics",
    iconName: "Cpu",
    ctaText: "Sell This Material",
    badgeText: "Special Handling",
  },
];
