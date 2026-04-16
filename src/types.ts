export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "boxes" | "strawberries" | "cakes" | "fountain" | "gifts" | "celebration";
  tags: string[];
  prepTime: string;
  isSpecial?: boolean;
};

export type Review = {
  id: string;
  productId: string;
  user: string;
  comment: string;
  rating: number;
  date: string;
};

export type OrderMode = "pickup" | "delivery";

export type CartItem = {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  image: string;
  giftNote?: string;
};

export type CartStore = {
  items: CartItem[];
  mode: OrderMode;
  location?: string;
};
