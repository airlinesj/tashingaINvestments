export type Department = "retail" | "bulk" | "kitchenware";

export type StoreLocation = {
  id: string;
  name: string;
  area: "Katanga" | "Govans" | "Knowe";
  departments: Department[];
  description: string;
  directions: string;
};

export type StoreProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  departments: Department[];
  branches: string[];
  image: string;
  imageAlt: string;
  options: { label: string; values: string[] }[];
};

export const storeContact = {
  whatsappNumber: "263717878315",
  displayPhone: "+263 71 787 8315",
  openTime: "8:00 AM",
  closeTime: "6:00 PM",
  timezone: "Africa/Harare",
  coverageAreas: ["Katanga", "Govans", "Knowe"],
};

export const locations: StoreLocation[] = [
  {
    id: "katanga-retail",
    name: "Katanga Durawall — Retail Shop",
    area: "Katanga",
    departments: ["retail"],
    description: "Everyday groceries, household essentials and fresh daily stock.",
    directions: "Katanga Durawall · landmark directions to be confirmed",
  },
  {
    id: "katanga-wholesale",
    name: "Katanga Durawall — Wholesale Shop",
    area: "Katanga",
    departments: ["bulk"],
    description: "Bulk groceries, case pricing and reseller-ready stock.",
    directions: "Katanga Durawall · landmark directions to be confirmed",
  },
  {
    id: "katanga-kitchenware",
    name: "Katanga — Kitchenware Shop",
    area: "Katanga",
    departments: ["kitchenware"],
    description: "Cups, pots, utensils, storage and home-kitchen essentials.",
    directions: "Katanga · landmark directions to be confirmed",
  },
  {
    id: "govans",
    name: "Govans Branch",
    area: "Govans",
    departments: ["retail", "kitchenware"],
    description: "Convenient retail groceries and kitchenware essentials.",
    directions: "Govans · landmark directions to be confirmed",
  },
  {
    id: "knowe",
    name: "Knowe Branch",
    area: "Knowe",
    departments: ["retail", "bulk", "kitchenware"],
    description: "Our all-in-one flagship for groceries, bulk and kitchenware.",
    directions: "Knowe · landmark directions to be confirmed",
  },
  // Add a new Norton branch here; use a unique id and the supported department keys.
];

export const products: StoreProduct[] = [
  {
    id: "mealie-meal",
    name: "Mealie-meal",
    category: "Pantry staples",
    description: "Maize meal for everyday family meals and larger kitchens.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "knowe"],
    image: "/products/bulk-grains.jpg",
    imageAlt: "Large sacks of flour and grains displayed on a wholesale shop shelf",
    options: [
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Bag size", values: ["5 kg", "10 kg", "20 kg", "Ask about bulk sizes"] },
      { label: "Meal type", values: ["Ask about current options", "Any available"] },
    ],
  },
  {
    id: "cooking-oil",
    name: "Cooking oil",
    category: "Pantry staples",
    description: "Cooking oil for family kitchens, caterers and resellers.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "knowe"],
    image: "/products/cooking-oil.jpg",
    imageAlt: "Glass bottles filled with golden cooking oil",
    options: [
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Size", values: ["2 L bottle", "5 L bottle", "20 L bulk", "Ask about case sizes"] },
    ],
  },
  {
    id: "sugar",
    name: "Sugar",
    category: "Pantry staples",
    description: "Stock up for home, the tuck shop or your next gathering.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "knowe"],
    image: "/products/sugar.jpg",
    imageAlt: "Bags of sugar arranged on a table",
    options: [
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Type", values: ["White", "Brown", "Any available"] },
      { label: "Bag size", values: ["2 kg", "5 kg", "10 kg", "Ask about bulk sizes"] },
    ],
  },
  {
    id: "rice-flour",
    name: "Rice & flour",
    category: "Pantry staples",
    description: "Reliable cupboard staples for daily meals and catering.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "knowe"],
    image: "/products/rice.jpg",
    imageAlt: "White rice arranged in baskets",
    options: [
      { label: "Product", values: ["Rice", "Wheat flour", "Ask about other flour"] },
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Bag size", values: ["2 kg", "5 kg", "10 kg", "Ask about bulk sizes"] },
    ],
  },
  {
    id: "tea-beverages",
    name: "Tea & beverages",
    category: "Drinks & snacks",
    description: "Tea-time favourites and refreshments for the whole family.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "govans", "knowe"],
    image: "/products/tea.jpg",
    imageAlt: "A tea sachet ready to brew",
    options: [
      { label: "Type", values: ["Tea", "Coffee", "Other beverages", "Any available"] },
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Pack size", values: ["Small pack", "Family pack", "Ask about case sizes"] },
    ],
  },
  {
    id: "snacks",
    name: "Snacks & treats",
    category: "Drinks & snacks",
    description: "Popular treats for lunchboxes, home shelves and tuck shops.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "govans", "knowe"],
    image: "/products/snacks.jpg",
    imageAlt: "A bag of crisps ready to serve",
    options: [
      { label: "Flavour", values: ["Ask about today's flavours", "Any available"] },
      { label: "Brand", values: ["Any available brand", "Please confirm current brands"] },
      { label: "Pack size", values: ["Single pack", "Multipack", "Ask about cases"] },
    ],
  },
  {
    id: "soap-detergent",
    name: "Soaps & detergents",
    category: "Home care",
    description: "Cleaning and laundry essentials for a well-stocked home.",
    departments: ["retail", "bulk"],
    branches: ["katanga-retail", "katanga-wholesale", "govans", "knowe"],
    image: "/products/home-care.jpg",
    imageAlt: "Laundry detergent bottles arranged on a store shelf",
    options: [
      { label: "Product", values: ["Laundry detergent", "Bar soap", "Dishwashing liquid", "Any available"] },
      { label: "Scent", values: ["Ask about available scents", "Any available"] },
      { label: "Pack size", values: ["Single", "Family size", "Ask about cases"] },
    ],
  },
  {
    id: "cups-mugs",
    name: "Cups & mug sets",
    category: "Kitchenware",
    description: "Everyday ceramics and giftable mug sets for your home.",
    departments: ["kitchenware"],
    branches: ["katanga-kitchenware", "govans", "knowe"],
    image: "/products/cups.jpg",
    imageAlt: "A collection of handmade ceramic cups",
    options: [
      { label: "Set size", values: ["Single cup", "Set of 4", "Set of 6", "Ask about sets"] },
      { label: "Colour", values: ["Neutral", "Colourful", "Ask about available colours"] },
      { label: "Style", values: ["Mugs", "Cups and saucers", "Any available"] },
    ],
  },
  {
    id: "dinnerware",
    name: "Dinnerware",
    category: "Kitchenware",
    description: "Build a practical table setting for family meals and guests.",
    departments: ["kitchenware"],
    branches: ["katanga-kitchenware", "govans", "knowe"],
    image: "/products/dinnerware.jpg",
    imageAlt: "Ceramic bowls and plates arranged on a table",
    options: [
      { label: "Set size", values: ["Single piece", "Set of 4", "Set of 6", "Ask about sets"] },
      { label: "Colour", values: ["White", "Neutral", "Ask about available colours"] },
      { label: "Piece", values: ["Plates", "Bowls", "Full set", "Any available"] },
    ],
  },
  {
    id: "stainless-pots",
    name: "Stainless steel pots",
    category: "Kitchenware",
    description: "Hard-working cookware for everyday cooking and big gatherings.",
    departments: ["kitchenware"],
    branches: ["katanga-kitchenware", "knowe"],
    image: "/products/cookware.jpg",
    imageAlt: "Shiny stainless steel cooking pots with lids",
    options: [
      { label: "Size", values: ["Small", "Medium", "Large", "Ask about capacities"] },
      { label: "Set", values: ["Single pot", "Pot set", "Ask about available sets"] },
      { label: "Finish", values: ["Stainless steel", "Any available"] },
    ],
  },
  {
    id: "thermal-flasks",
    name: "Thermal flasks",
    category: "Kitchenware",
    description: "Keep drinks ready for school runs, work and family outings.",
    departments: ["kitchenware"],
    branches: ["katanga-kitchenware", "govans", "knowe"],
    image: "/products/flask.jpg",
    imageAlt: "A reusable water bottle with a secure lid",
    options: [
      { label: "Capacity", values: ["500 ml", "750 ml", "1 L", "Ask about sizes"] },
      { label: "Colour", values: ["Black", "Blue", "Ask about available colours"] },
      { label: "Type", values: ["Thermal flask", "Water bottle", "Any available"] },
    ],
  },
  {
    id: "utensils-storage-towels",
    name: "Utensils, storage & dish towels",
    category: "Kitchenware",
    description: "Serving spoons, food containers and cotton dish towels.",
    departments: ["kitchenware"],
    branches: ["katanga-kitchenware", "govans", "knowe"],
    image: "/products/towels.jpg",
    imageAlt: "A row of folded and hanging kitchen towels",
    options: [
      { label: "Product", values: ["Serving utensils", "Storage containers", "Dish towels", "Any available"] },
      { label: "Colour", values: ["Neutral", "Colourful", "Ask about available colours"] },
      { label: "Pack size", values: ["Single", "Set", "Ask about available sets"] },
    ],
  },
];

export const departmentNames: Record<Department, string> = {
  retail: "Retail Groceries",
  bulk: "Bulk & Wholesale",
  kitchenware: "Kitchenware",
};

