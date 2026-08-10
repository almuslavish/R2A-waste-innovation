export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  location: string;
  rating: number;
  isDemo?: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    quote:
      "R2A Waste Innovation transformed our hotel's waste management. Scheduled pickups are always punctual, and our recyclable sorting efficiency has doubled.",
    authorName: "Ahmadu Bello",
    authorRole: "Facility Manager",
    companyName: "Grand Plaza Hotel [Demo]",
    location: "Kaduna, Nigeria",
    rating: 5,
    isDemo: true,
  },
  {
    id: "test-2",
    quote:
      "Selling scrap metals and bulk cardboard directly through R2A turned what used to be a disposal expense into clear value for our supermarket operations.",
    authorName: "Fatima Danjuma",
    authorRole: "Operations Lead",
    companyName: "Arewa Fresh Supermarket [Demo]",
    location: "Kaduna, Nigeria",
    rating: 5,
    isDemo: true,
  },
  {
    id: "test-3",
    quote:
      "For our residential estate, R2A's reliable schedule eliminated overflowing bins completely. Their team is polite, professional, and tech-driven.",
    authorName: "Engr. Kabir Umar",
    authorRole: "Estate Executive",
    companyName: "Barnawa Heights Estate [Demo]",
    location: "Kaduna, Nigeria",
    rating: 5,
    isDemo: true,
  },
];
