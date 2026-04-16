import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "mother-day-ultimate",
    slug: "mother-day-ultimate-box",
    name: "The Matriarch Box",
    description: "A decadent selection of our finest dark and ruby chocolate truffles, paired with gold-leaf dipped strawberries. Crafted specifically for Mother's Day.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1549007994-cb92cfd7448d?auto=format&fit=crop&q=80&w=800",
    category: "gifts",
    tags: ["Mothers Day", "Romance", "Premium"],
    prepTime: "24 Hours",
    isSpecial: true
  },
  {
    id: "classic-truffle-box",
    slug: "classic-artisan-truffles",
    name: "Classic Artisan Truffles",
    description: "Our signature 12-piece box featuring Jamaican sea salt caramel, dark ganache, and passionfruit cream.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1548907040-4baa42d100c9?auto=format&fit=crop&q=80&w=800",
    category: "boxes",
    tags: ["Classic", "Gift"],
    prepTime: "Same Day"
  },
  {
    id: "dipped-strawberries-lux",
    slug: "luxury-dipped-strawberries",
    name: "Velvet Dipped Strawberries",
    description: "Fresh, giant strawberries hand-dipped in premium Belgian milk chocolate and drizzled with white chocolate silk.",
    price: 3800,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800",
    category: "strawberries",
    tags: ["Romance", "Fresh"],
    prepTime: "2 Hours"
  },
  {
    id: "ruby-velvet-cake",
    slug: "ruby-velvet-celebration-cake",
    name: "Ruby Velvet Celebration Cake",
    description: "A stunning 3-layer velvet cake coated in our exclusive ruby chocolate frosting. Rare, limited, and visually cinematic.",
    price: 12000,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    category: "cakes",
    tags: ["Celebration", "Special"],
    prepTime: "48 Hours",
    isSpecial: true
  },
  {
    id: "chocolate-fountain-mini",
    slug: "home-event-fountain",
    name: "Mini Fountain Experience",
    description: "Bring the magic home. A table-top luxury chocolate fountain with 2kg of our signature flowing chocolate.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800", // placeholder
    category: "fountain",
    tags: ["Events", "Party"],
    prepTime: "72 Hours"
  }
];

export const DELIVERY_ZONES = [
  "Kingston & St. Andrew",
  "St. Catherine"
];

export const PICKUP_ADDRESS = "9 Hibiscus Drive, Kingston Jamaica";
