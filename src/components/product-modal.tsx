"use client";

import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store-context";

export function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();

  return (
    <AnimatePresence>
    <motion.div
      className="overlay"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="modal-close" aria-label="Close product details" onClick={onClose}><X size={19} /></button>
        <div className="grid md:grid-cols-2">
          <div className="modal-image-wrap">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <p className="eyebrow">{product.gsm} / DROP 01</p>
            <h2 id="product-modal-title" className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {product.name}
            </h2>
            <p className="mt-3 text-xl text-zinc-200">₹{product.price.toLocaleString("en-IN")}</p>
            <p className="mt-5 text-sm leading-7 text-zinc-400">{product.description}</p>
            <div className="mt-5 border-y border-line py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Fabric / fit</p>
              <p className="mt-2 text-sm text-zinc-300">{product.fabric}</p>
              <p className="mt-1 text-xs text-zinc-500">{product.fit}</p>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span className="size-pill text-[11px]">SIZE: L (LARGE)</span>
              <div className="quantity-control">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button>
                <span>{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={14} /></button>
              </div>
            </div>
            <p className="mt-4 text-xs text-zinc-500">Limited archive — available in Large (L) only.</p>
            <button
              type="button"
              className="button-primary mt-6 w-full"
              onClick={() => {
                addToCart(product, quantity);
                onClose();
              }}
            >
              Add to bag · ₹{(product.price * quantity).toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      </motion.section>
    </motion.div>
    </AnimatePresence>
  );
}
