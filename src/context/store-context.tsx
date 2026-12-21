"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";
import { SAMPLE_ORDER, type OrderItem, type StoreOrder } from "@/lib/orders";

type CartLine = OrderItem;

type StoreContextValue = {
  cart: CartLine[];
  orders: StoreOrder[];
  cartOpen: boolean;
  cartCount: number;
  subtotal: number;
  hydrated: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  placeOrder: (order: StoreOrder) => void;
  clearCart: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("rudrix-cart");
      const savedOrders = localStorage.getItem("rudrix-orders");
      setCart(savedCart ? (JSON.parse(savedCart) as CartLine[]) : []);
      setOrders(
        savedOrders ? (JSON.parse(savedOrders) as StoreOrder[]) : [SAMPLE_ORDER],
      );
    } catch (error) {
      console.error("Could not load RUDRIX demo data from localStorage.", error);
      setCart([]);
      setOrders([SAMPLE_ORDER]);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("rudrix-cart", JSON.stringify(cart));
    localStorage.setItem("rudrix-orders", JSON.stringify(orders));
  }, [cart, orders, hydrated]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity,
          size: "L",
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setCart((current) =>
      quantity < 1
        ? current.filter((item) => item.productId !== productId)
        : current.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          ),
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => updateQuantity(productId, 0),
    [updateQuantity],
  );

  const placeOrder = useCallback((order: StoreOrder) => {
    setOrders((current) => [order, ...current.filter((item) => item.id !== order.id)]);
    setCart([]);
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = useMemo(
    () => ({
      cart,
      orders,
      cartOpen,
      cartCount,
      subtotal,
      hydrated,
      setCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      placeOrder,
      clearCart,
    }),
    [
      cart,
      orders,
      cartOpen,
      cartCount,
      subtotal,
      hydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      placeOrder,
      clearCart,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
