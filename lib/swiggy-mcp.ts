export type Participant = {
  id: string;
  name: string;
  role: "host" | "member";
  color: string;
  status: "online" | "choosing" | "ready";
};

export type MenuItem = {
  id: string;
  restaurantId: string;
  name: string;
  category: "burger" | "pizza" | "biryani" | "drink" | "snack";
  price: number;
  image: string;
  popular?: boolean;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  eta: string;
  rating: number;
  deliveryFee: number;
  platformFee: number;
  image: string;
};

export type CartLine = {
  id: string;
  itemId: string;
  participantId: string;
  quantity: number;
};

export const participants: Participant[] = [
  {
    id: "ayush",
    name: "Ayush",
    role: "host",
    color: "#fb6a2a",
    status: "online",
  },
  {
    id: "neha",
    name: "Neha",
    role: "member",
    color: "#1d9a8a",
    status: "ready",
  },
  {
    id: "rohan",
    name: "Rohan",
    role: "member",
    color: "#6f5bd8",
    status: "choosing",
  },
  {
    id: "mira",
    name: "Mira",
    role: "member",
    color: "#d94c7c",
    status: "ready",
  },
  {
    id: "kabir",
    name: "Kabir",
    role: "member",
    color: "#2479c9",
    status: "choosing",
  },
];

export const lateParticipant: Participant = {
  id: "isha",
  name: "Isha",
  role: "member",
  color: "#a9781f",
  status: "online",
};

export const restaurants: Restaurant[] = [
  {
    id: "burger-king",
    name: "Burger King",
    cuisine: "Burgers, Fries",
    eta: "24 min",
    rating: 4.3,
    deliveryFee: 52,
    platformFee: 18,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pizza-hut",
    name: "Pizza Hut",
    cuisine: "Pizza, Sides",
    eta: "31 min",
    rating: 4.1,
    deliveryFee: 64,
    platformFee: 18,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "biryani-blues",
    name: "Biryani Blues",
    cuisine: "Biryani, Kebabs",
    eta: "28 min",
    rating: 4.4,
    deliveryFee: 58,
    platformFee: 18,
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    cuisine: "Burgers, Meals",
    eta: "22 min",
    rating: 4.2,
    deliveryFee: 49,
    platformFee: 18,
    image:
      "https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?auto=format&fit=crop&w=900&q=80",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "bk-whopper",
    restaurantId: "burger-king",
    name: "Veg Whopper",
    category: "burger",
    price: 179,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bk-crispy",
    restaurantId: "burger-king",
    name: "Crispy Chicken Meal",
    category: "burger",
    price: 229,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bk-fries",
    restaurantId: "burger-king",
    name: "Peri Peri Fries",
    category: "snack",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ph-margherita",
    restaurantId: "pizza-hut",
    name: "Margherita Pizza",
    category: "pizza",
    price: 299,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ph-pepsi",
    restaurantId: "pizza-hut",
    name: "Pepsi Can",
    category: "drink",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bb-chicken",
    restaurantId: "biryani-blues",
    name: "Chicken Dum Biryani",
    category: "biryani",
    price: 249,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "mc-maharaja",
    restaurantId: "mcdonalds",
    name: "Maharaja Mac Meal",
    category: "burger",
    price: 239,
    image:
      "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80",
  },
];

export const starterCart: CartLine[] = [
  { id: "line-1", itemId: "bk-whopper", participantId: "ayush", quantity: 1 },
  { id: "line-2", itemId: "ph-margherita", participantId: "neha", quantity: 1 },
  { id: "line-3", itemId: "bk-crispy", participantId: "rohan", quantity: 1 },
  { id: "line-4", itemId: "bb-chicken", participantId: "mira", quantity: 1 },
  { id: "line-5", itemId: "bk-fries", participantId: "ayush", quantity: 1 },
];

export function formatRupees(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function getItem(itemId: string) {
  const item = menuItems.find((entry) => entry.id === itemId);
  if (!item) {
    throw new Error(`Unknown item ${itemId}`);
  }
  return item;
}

export function getRestaurant(restaurantId: string) {
  const restaurant = restaurants.find((entry) => entry.id === restaurantId);
  if (!restaurant) {
    throw new Error(`Unknown restaurant ${restaurantId}`);
  }
  return restaurant;
}

export function summarizeCart(lines: CartLine[], optimized: boolean) {
  const activeRestaurantIds = Array.from(
    new Set(lines.map((line) => getItem(line.itemId).restaurantId)),
  );
  const subtotal = lines.reduce(
    (sum, line) => sum + getItem(line.itemId).price * line.quantity,
    0,
  );
  const tax = subtotal * 0.05;
  const rawFees = activeRestaurantIds.reduce((sum, restaurantId) => {
    const restaurant = getRestaurant(restaurantId);
    return sum + restaurant.deliveryFee + restaurant.platformFee;
  }, 0);
  const optimizedFeeDiscount = optimized && activeRestaurantIds.length > 1 ? 84 : 0;
  const fees = Math.max(rawFees - optimizedFeeDiscount, 0);
  const total = subtotal + tax + fees;

  return {
    subtotal,
    tax,
    fees,
    rawFees,
    saved: rawFees - fees,
    total,
    restaurantCount: activeRestaurantIds.length,
  };
}

export function splitBill(
  lines: CartLine[],
  people: Participant[],
  optimized: boolean,
) {
  const summary = summarizeCart(lines, optimized);
  const itemTotalByParticipant = new Map<string, number>();

  for (const line of lines) {
    const item = getItem(line.itemId);
    itemTotalByParticipant.set(
      line.participantId,
      (itemTotalByParticipant.get(line.participantId) ?? 0) +
        item.price * line.quantity,
    );
  }

  const activePeople = people.filter((person) =>
    itemTotalByParticipant.has(person.id),
  );

  return activePeople.map((person) => {
    const itemTotal = itemTotalByParticipant.get(person.id) ?? 0;
    const proportionalTax =
      summary.subtotal > 0 ? (itemTotal / summary.subtotal) * summary.tax : 0;
    const sharedFees = activePeople.length
      ? summary.fees / activePeople.length
      : 0;

    return {
      participant: person,
      itemTotal,
      tax: proportionalTax,
      fees: sharedFees,
      owes: itemTotal + proportionalTax + sharedFees,
    };
  });
}
