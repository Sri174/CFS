export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Espresso' | 'Latte Art' | 'Cold Brew' | 'Pastries';
  isPopular?: boolean;
};

export const menuItems: MenuItem[] = [
  // Latte Art (The Speciality)
  {
    id: "la-1",
    name: "Custom 3D Portrait Latte",
    description: "Our signature! Your face perfectly recreated in espresso powder on rich microfoam.",
    price: 8.50,
    category: "Latte Art",
    isPopular: true
  },
  {
    id: "la-2",
    name: "Golden Vanilla Canvas",
    description: "Madagascar vanilla bean latte, acting as the perfect sweet canvas for any 3D print design.",
    price: 7.50,
    category: "Latte Art"
  },
  
  // Espresso
  {
    id: "esp-1",
    name: "Reserve Espresso",
    description: "Double shot of our single-origin Ethiopian roast. Notes of dark chocolate and blueberry.",
    price: 3.50,
    category: "Espresso"
  },
  {
    id: "esp-2",
    name: "Cortado",
    description: "Equal parts espresso and warmly textured milk. Perfectly balanced.",
    price: 4.25,
    category: "Espresso"
  },
  {
    id: "esp-3",
    name: "Smoked Sea Salt Mocha",
    description: "Rich dark chocolate, espresso, steamed milk, finished with a touch of smoked sea salt.",
    price: 5.75,
    category: "Espresso",
    isPopular: true
  },

  // Cold Brew
  {
    id: "cb-1",
    name: "Kyoto Cold Brew",
    description: "Steeped for 18 hours. Smooth, bold, and incredibly low acidity.",
    price: 4.50,
    category: "Cold Brew"
  },
  {
    id: "cb-2",
    name: "Nitro Maple Pecan",
    description: "Our classic cold brew infused with nitrogen, sweet maple, and roasted pecan notes.",
    price: 5.50,
    category: "Cold Brew",
    isPopular: true
  },

  // Pastries
  {
    id: "pas-1",
    name: "Brown Butter Croissant",
    description: "Flaky, buttery layers baked fresh every morning with a hint of caramelized brown butter.",
    price: 4.00,
    category: "Pastries"
  },
  {
    id: "pas-2",
    name: "Espresso Dark Chocolate Tart",
    description: "Decadent dark chocolate ganache infused with our house espresso in a crisp shell.",
    price: 6.50,
    category: "Pastries"
  }
];
