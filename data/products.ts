export interface Product {
  id: string;
  name: string;
  categorySlug: string;
  category: string;
  image: string;
  imageFit?: "cover" | "contain";
  description: string;
  highlights?: string[];
  tags: string[];
  featured: boolean;
  price?: string | null;
}

export const products: Product[] = [
  {
    id: "dubai-kunafa-chocolate",
    name: "Dubai Kunafa Chocolate",
    categorySlug: "kunafa-chocolates",
    category: "Kunafa Chocolates",
    image: "/dubaikunafa.png",
    imageFit: "contain",
    description: "Premium Belgian chocolate filled with roasted Kunafa and rich natural pistachio cream.",
    highlights: ["Authentic Middle Eastern flavours", "40% Cocoa Belgian Chocolate", "Crisp roasted Kunafa filling"],
    tags: ["chocolate", "kunafa", "premium", "gift", "dubai", "pistachio"],
    featured: true,
    price: null
  },
  {
    id: "belgian-kunafa-chocolate",
    name: "Belgian Kunafa Chocolate Bar",
    categorySlug: "kunafa-chocolates",
    category: "Kunafa Chocolates",
    image: "/kunafachoclate.png",
    imageFit: "contain",
    description: "Smooth Belgian milk chocolate packed with creamy pistachio spread and golden kunafa crunch.",
    highlights: ["Made with Belgian chocolate", "Rich pistachio cream center", "Ideal for gifting & sharing"],
    tags: ["chocolate", "kunafa", "belgian", "pistachio"],
    featured: false,
    price: null
  },
  {
    id: "toblerone-swiss-chocolate",
    name: "Toblerone Swiss Milk Chocolate",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/toblerone.png",
    imageFit: "contain",
    description: "Iconic Swiss milk chocolate crafted with sweet honey and crunchy almond nougat.",
    highlights: ["Authentic Swiss chocolate", "Honey & almond nougat", "Classic gifting favorite"],
    tags: ["chocolate", "toblerone", "swiss", "almond", "imported"],
    featured: true,
    price: null
  },
  {
    id: "galaxy-flutes",
    name: "Galaxy Flutes",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/galaxy.png",
    imageFit: "contain",
    description: "Delicate, crispy wafer rolls filled with luscious cream and wrapped in smooth Galaxy chocolate.",
    highlights: ["Crispy wafer layers", "Silky Galaxy chocolate coating", "Popular imported treat"],
    tags: ["chocolate", "galaxy", "flutes", "wafer", "imported"],
    featured: true,
    price: null
  },
  {
    id: "kinder-bueno",
    name: "Kinder Bueno",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/kinder-bueno.png",
    imageFit: "contain",
    description: "Crispy hazelnut-filled wafer coated in creamy milk chocolate for a light, indulgent bite.",
    highlights: ["Creamy milk & hazelnut filling", "Twin-bar pack", "Loved by all ages"],
    tags: ["chocolate", "kinder", "hazelnut", "imported"],
    featured: false,
    price: null
  },
  {
    id: "dairy-milk-silk-bubbly",
    name: "Cadbury Dairy Milk Silk Bubbly",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/bubbly.png",
    imageFit: "contain",
    description: "Aerated silky chocolate bubbles that melt effortlessly for a smooth, indulgent chocolate experience.",
    highlights: ["Signature bubbly texture", "Rich creamy Cadbury milk chocolate", "Great for celebrations"],
    tags: ["chocolate", "cadbury", "silk", "bubbly"],
    featured: false,
    price: null
  },
  {
    id: "snickers-chocolate",
    name: "Snickers Chocolate Bar",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/snickers.png",
    imageFit: "contain",
    description: "Roasted peanuts, golden caramel, and smooth nougat coated in rich milk chocolate.",
    highlights: ["Loaded with roasted peanuts", "Rich caramel & nougat", "Satisfying energy snack"],
    tags: ["chocolate", "snickers", "peanuts", "caramel"],
    featured: false,
    price: null
  },
  {
    id: "premium-medjool-dates",
    name: "Premium Medjool Dates",
    categorySlug: "dates",
    category: "Dates",
    image: "/cat-dates.jpg",
    imageFit: "cover",
    description: "Large, sweet, and succulent Medjool dates, carefully selected for the highest quality.",
    highlights: ["Jumbo size", "Naturally sweet", "Rich in fiber"],
    tags: ["dates", "medjool", "healthy", "premium"],
    featured: true,
    price: null
  },
  {
    id: "roasted-california-almonds",
    name: "Roasted California Almonds",
    categorySlug: "dry-fruits-nuts",
    category: "Dry Fruits & Nuts",
    image: "/cat-nuts.jpg",
    imageFit: "cover",
    description: "Premium California almonds and assorted nuts, perfectly roasted and fresh.",
    highlights: ["High in protein", "Crunchy and fresh", "Perfect daily snack"],
    tags: ["nuts", "almonds", "healthy", "roasted"],
    featured: false,
    price: null
  },
  {
    id: "ferrero-rocher-collection",
    name: "Ferrero Rocher Collection",
    categorySlug: "chocolates",
    category: "Chocolates",
    image: "/WhatsApp Image 2026-09-22 at 9.23.56 PM.jpeg",
    imageFit: "cover",
    description: "The classic Ferrero Rocher collection, featuring roasted hazelnut and crisp milk chocolate perfection.",
    highlights: ["Imported chocolates", "Elegant gold packaging", "Ideal for celebrations"],
    tags: ["chocolate", "ferrero", "gift", "imported"],
    featured: false,
    price: null
  },
  {
    id: "imported-pringles",
    name: "Imported Pringles Assortment",
    categorySlug: "imported-snacks",
    category: "Imported Snacks",
    image: "/WhatsApp Image 2026-09-22 at 9.23.56 PM.jpeg",
    imageFit: "cover",
    description: "A wide variety of imported Pringles flavours and gourmet snacks stocked fresh in-store.",
    highlights: ["Unique flavours", "Imported directly", "Perfect party snack"],
    tags: ["snacks", "pringles", "imported", "chips"],
    featured: false,
    price: null
  },
  {
    id: "premium-wedding-hamper",
    name: "Premium Wedding Hamper",
    categorySlug: "gift-hampers",
    category: "Gift Hampers",
    image: "/WhatsApp Image 2026-09-26 at 8.08.18 PM.jpeg",
    imageFit: "cover",
    description: "An elegant, bespoke hamper containing our finest dates, chocolates, and nuts, arranged beautifully for a wedding.",
    highlights: ["Customizable", "Luxury packaging", "Premium selection"],
    tags: ["hamper", "wedding", "gift", "luxury"],
    featured: false,
    price: null
  },
  {
    id: "creamy-eclairs",
    name: "Ace Eclairs & Toffees",
    categorySlug: "sweets",
    category: "Sweets",
    image: "/WhatsApp Image 2026-09-22 at 9.25.56 PM.jpeg",
    imageFit: "cover",
    description: "Soft, chewy caramel eclairs and imported confectioneries loved by families and kids.",
    highlights: ["Classic taste", "Loved by kids", "Great for sharing"],
    tags: ["sweets", "caramel", "chocolate", "kids", "eclairs"],
    featured: false,
    price: null
  },
  {
    id: "pistachio-ice-cream",
    name: "Arun Ice Creams Collection",
    categorySlug: "ice-creams",
    category: "Ice Creams",
    image: "/WhatsApp Image 2026-09-22 at 9.25.05 PM.jpeg",
    imageFit: "cover",
    description: "Creamy tubs, Almond Crisp, Tender Coconut, Chocolate & Kesar Pista ice creams available in-store.",
    highlights: ["Wide range of tubs & bars", "Creamy texture", "Chilled & refreshing"],
    tags: ["ice cream", "pistachio", "dessert", "arun"],
    featured: false,
    price: null
  }
];
