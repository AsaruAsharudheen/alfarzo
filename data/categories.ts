export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
}

export const categories: Category[] = [
  {
    id: "c1",
    slug: "dates",
    name: "Dates",
    description: "Premium dates for everyday enjoyment and gifting.",
    image: "/cat-dates.jpg",
    imageFit: "cover",
  },
  {
    id: "c2",
    slug: "dry-fruits-nuts",
    name: "Dry Fruits & Nuts",
    description: "Carefully selected premium nuts and dry fruits.",
    image: "/cat-nuts.jpg",
    imageFit: "cover",
  },
  {
    id: "c3",
    slug: "chocolates",
    name: "Chocolates",
    description: "Fine chocolates from around the world.",
    image: "/toblerone.png",
    imageFit: "contain",
  },
  {
    id: "c4",
    slug: "kunafa-chocolates",
    name: "Kunafa Chocolates",
    description: "Rich chocolate creations inspired by roasted Kunafa.",
    image: "/dubaikunafa.png",
    imageFit: "contain",
  },
  {
    id: "c5",
    slug: "imported-snacks",
    name: "Imported Snacks",
    description: "Delicious and unique imported treats.",
    image: "/WhatsApp Image 2026-09-22 at 9.23.56 PM.jpeg",
    imageFit: "cover",
  },
  {
    id: "c6",
    slug: "ice-creams",
    name: "Ice Creams",
    description: "Premium ice creams to delight your taste buds.",
    image: "/WhatsApp Image 2026-09-22 at 9.25.05 PM.jpeg",
    imageFit: "cover",
  },
  {
    id: "c7",
    slug: "sweets",
    name: "Sweets",
    description: "Traditional and modern sweets for every occasion.",
    image: "/WhatsApp Image 2026-09-22 at 9.25.56 PM.jpeg",
    imageFit: "cover",
  },
  {
    id: "c8",
    slug: "gift-hampers",
    name: "Gift Hampers",
    description: "Thoughtfully curated gifts for memorable moments.",
    image: "/WhatsApp Image 2026-09-26 at 8.08.18 PM.jpeg",
    imageFit: "cover",
  }
];
