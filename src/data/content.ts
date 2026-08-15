export const FOODPANDA_URL =
  "https://www.foodpanda.pk/restaurant/brqt/sweet-spoon-brqt";
export const PHONE_DISPLAY = "+92 300 4084133";
export const PHONE_TEL = "tel:+923004084133";
export const ADDRESS_LINE1 = "423, Block E, Pia Housing Scheme,";
export const ADDRESS_LINE2 = "Lahore, 54770, Pakistan";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=423+Block+E+Pia+Housing+Scheme+Lahore+Pakistan";

export type Product = {
  name: string;
  description: string;
  image?: string;
  category: "Ice Cream" | "Shakes" | "Cold Coffee" | "Desserts";
};

export const FEATURED_PRODUCTS: Product[] = [
  {
    name: "Mango Ice Cream",
    description: "Thick, creamy and packed with genuine mango flavor.",
    image: "/images/mango-icecream.jpg",
    category: "Ice Cream",
  },
  {
    name: "Strawberry Ice Cream",
    description: "Smooth, creamy and full of strawberry flavor.",
    image: "/images/strawberry-icecream.jpg",
    category: "Ice Cream",
  },
  {
    name: "Mango Cheesecake Shake",
    description: "A rich mango shake with an indulgent cheesecake twist.",
    image: "/images/mango-cheesecake-shake.jpg",
    category: "Shakes",
  },
  {
    name: "Cold Coffee",
    description: "Smooth, chilled and seriously satisfying.",
    image: "/images/cold-coffee.jpg",
    category: "Cold Coffee",
  },
];

export const MENU_CATEGORIES: { title: Product["category"]; items: Product[] }[] = [
  {
    title: "Ice Cream",
    items: FEATURED_PRODUCTS.filter((p) => p.category === "Ice Cream"),
  },
  {
    title: "Shakes",
    items: FEATURED_PRODUCTS.filter((p) => p.category === "Shakes"),
  },
  {
    title: "Cold Coffee",
    items: FEATURED_PRODUCTS.filter((p) => p.category === "Cold Coffee"),
  },
  {
    title: "Desserts",
    items: [],
  },
];

export const REVIEWS = [
  {
    text: "Amazing taste and quality. Their mango cheesecake shake is worth trying.",
    author: "Google Review",
  },
  {
    text: "Mango and strawberry icecream is outstanding!! Thick, creamy, and genuine flavour.",
    author: "Google Review",
  },
  {
    text: "All the flavours are worth-trying. Mango is top-notch; just the right taste and texture.",
    author: "Google Review",
  },
];
