export interface NavItem {
  title: string;
  href: string;
}

export const navItems: NavItem[] = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "How It Works", href: "#how-it-works" },
  { title: "Business", href: "#business" },
  { title: "FAQ", href: "#faq" },
];

export const ctaButtons = {
  requestPickup: {
    title: "Request Pickup",
    href: "/login",
  },
};
