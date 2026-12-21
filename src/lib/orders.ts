export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size: "L";
};

export type CustomerAddress = {
  name: string;
  phone: string;
  email?: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
};

export type StoreOrder = {
  id: string;
  phone: string;
  items: OrderItem[];
  total: number;
  address: CustomerAddress;
  status: "Placed" | "Packed" | "Shipped" | "Delivered";
  createdAt: string;
};

export const SAMPLE_ORDER: StoreOrder = {
  id: "RX-1042",
  phone: "9876543210",
  items: [
    {
      productId: "void-oversized-tee",
      name: "Void Oversized Tee",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=200&q=80",
      price: 799,
      quantity: 1,
      size: "L",
    },
    {
      productId: "nightfall-hoodie",
      name: "Nightfall Hoodie",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=200&q=80",
      price: 1899,
      quantity: 1,
      size: "L",
    },
  ],
  total: 2698,
  address: {
    name: "Demo Customer",
    phone: "9876543210",
    house: "12/A",
    street: "Market Road",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
  },
  status: "Shipped",
  createdAt: "2026-12-18T10:00:00.000Z",
};
