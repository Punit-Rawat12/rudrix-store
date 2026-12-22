"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/store-context";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, subtotal } = useStore();
  return (
    <AnimatePresence>
      {cartOpen && <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}>
      <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
        <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-7">
          <div>
            <p className="eyebrow">YOUR SELECTION</p>
            <h2 id="cart-title" className="mt-1 font-display text-xl font-bold text-white">Shopping bag</h2>
          </div>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X size={19} /></button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag size={29} className="text-zinc-600" strokeWidth={1.3} />
            <p className="mt-4 text-zinc-200">Your bag is empty.</p>
            <p className="mt-2 text-sm text-zinc-500">The next drop is waiting.</p>
            <Link href="/collection" className="button-outline mt-6" onClick={() => setCartOpen(false)}>Explore collection</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-7">
              {cart.map((item) => (
                <div key={item.productId} className="cart-line">
                  <img src={item.image} alt={item.name} className="h-24 w-[76px] rounded-sm object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-zinc-100">{item.name}</p>
                    <p className="mt-1 text-xs text-zinc-500">Size: L</p>
                    <p className="mt-2 text-sm text-zinc-200">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    <div className="mt-3 quantity-control">
                      <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.productId, item.quantity - 1)}><Minus size={12} /></button>
                      <span>{item.quantity}</span>
                      <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.productId, item.quantity + 1)}><Plus size={12} /></button>
                    </div>
                  </div>
                  <button type="button" aria-label={`Remove ${item.name}`} className="text-zinc-600 transition hover:text-red-400" onClick={() => removeFromCart(item.productId)}><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
            <div className="border-t border-line px-5 py-5 sm:px-7">
              <div className="flex justify-between text-xs text-zinc-500">
                <span>Original value</span>
                <span>₹{Math.round(subtotal / 0.8).toLocaleString("en-IN")}</span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-red-400">
                <span>Prepaid discount (20%)</span>
                <span>−₹{(Math.round(subtotal / 0.8) - subtotal).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-medium text-white">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <p className="mt-2 text-xs text-zinc-600">Shipping calculated at checkout.</p>
              <Link href="/checkout" className="button-primary mt-5 w-full" onClick={() => setCartOpen(false)}>Proceed to checkout</Link>
              <button type="button" className="mt-3 w-full py-2 text-xs text-zinc-500 transition hover:text-white" onClick={() => setCartOpen(false)}>Continue shopping</button>
            </div>
          </>
        )}
      </motion.aside>
    </motion.div>}
    </AnimatePresence>
  );
}
