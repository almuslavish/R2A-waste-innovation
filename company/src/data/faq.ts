export interface FAQItemData {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqData: FAQItemData[] = [
  {
    id: "faq-1",
    question: "What waste do you collect?",
    answer:
      "We collect general residential and commercial waste, as well as sorted recyclable materials including PET bottles, hard plastics, aluminium cans, scrap metals (iron, steel, brass), corrugated cartons, glass, and electronic waste.",
  },
  {
    id: "faq-2",
    question: "Do you collect from homes?",
    answer:
      "Yes! We provide flexible scheduled waste collection and recyclable pickup services for individual households, residential complexes, and gated estates.",
  },
  {
    id: "faq-3",
    question: "Do you buy recyclable materials?",
    answer:
      "Yes. We purchase bulk recyclable materials including PET bottles, aluminium, scrap metals, plastics, and cartons at competitive market rates based on measured weight and material grade.",
  },
  {
    id: "faq-4",
    question: "How do I request a pickup?",
    answer:
      "You can request a pickup right here on our website or by contacting our operational team. Simply choose your location, specify the type of material or waste, and select a preferred pickup date.",
  },
  {
    id: "faq-5",
    question: "How do I get paid for recyclables?",
    answer:
      "During collection or drop-off, our team weighs and sorts your recyclable materials using calibrated scales. Payment is processed transparently via direct bank transfer or instant digital credit once verified.",
  },
  {
    id: "faq-6",
    question: "Do you serve businesses?",
    answer:
      "Absolutely. We offer tailored B2B waste management plans for hotels, restaurants, supermarkets, offices, schools, factories, and event venues with custom pickup frequency and documentation.",
  },
  {
    id: "faq-7",
    question: "Where do you operate?",
    answer:
      "Our primary hub and operations are based in Kaduna, Nigeria, with structured plans and expandable architecture to serve additional Nigerian cities in subsequent expansion phases.",
  },
  {
    id: "faq-8",
    question: "How does recycling work?",
    answer:
      "Collected recyclables are brought to our sorting hubs, inspected, categorized by grade, compacted or bailed, and delivered directly to verified manufacturing and recycling partners for re-processing into raw materials.",
  },
];
