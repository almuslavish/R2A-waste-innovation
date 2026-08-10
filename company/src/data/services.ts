export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Truck"
    | "Recycle"
    | "Layers"
    | "Building2"
    | "Factory"
    | "Smartphone";
  ctaText: string;
  href: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "waste-collection",
    title: "Waste Collection",
    description:
      "Scheduled waste collection for households and organizations with reliable pickups.",
    iconName: "Truck",
    ctaText: "Learn More",
    href: "#cta",
  },
  {
    id: "recyclable-waste",
    title: "Recyclable Waste",
    description:
      "Collection of PET, plastic, cartons, glass and other recyclable materials.",
    iconName: "Recycle",
    ctaText: "Sell Recyclables",
    href: "#recyclables",
  },
  {
    id: "scrap-metal",
    title: "Scrap Metal",
    description:
      "Collection and aggregation of aluminium, iron, steel and other scrap metals.",
    iconName: "Layers",
    ctaText: "Request Scrap Pickup",
    href: "#recyclables",
  },
  {
    id: "business-waste",
    title: "Business Waste",
    description:
      "Customized waste-management solutions tailored for commercial establishments.",
    iconName: "Building2",
    ctaText: "Business Solutions",
    href: "#business",
  },
  {
    id: "recycling",
    title: "Recycling",
    description:
      "Sorting and aggregation of recyclable materials for processing and manufacturing partners.",
    iconName: "Factory",
    ctaText: "Partner With Us",
    href: "#cta",
  },
  {
    id: "digital-waste-management",
    title: "Digital Waste Management",
    description:
      "Digital pickup requests, verified records and smart future tracking tools.",
    iconName: "Smartphone",
    ctaText: "Explore Tech",
    href: "#cta",
  },
];
