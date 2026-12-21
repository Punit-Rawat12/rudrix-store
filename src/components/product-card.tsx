"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store-context";
import { ProductModal } from "@/components/product-modal";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart } = useStore();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <motion.article
        className="product-card group"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: (index % 5) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          className="product-image-wrap"
          aria-label={`View ${product.name}`}
          onClick={() => setModalOpen(true)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading={index > 1 ? "lazy" : "eager"}
          />
          <span className="product-number">{String(index + 1).padStart(2, "0")}</span>
          {product.label && <span className="product-label">{product.label}</span>}
          <span className="product-size-float">SIZE L ONLY</span>
          <span className="image-view"><ArrowUpRight size={14} /> QUICK VIEW</span>
        </button>
        <div className="product-card-info">
          <div className="flex items-start justify-between gap-3">
            <div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-left font-medium text-zinc-100 transition hover:text-white"
              >
                {product.name}
              </button>
              <p className="mt-1 text-[10px] uppercase tracking-[.13em] text-zinc-500">{product.gsm} · {product.category.split("·")[0].trim()}</p>
            </div>
            <span className="whitespace-nowrap text-sm font-medium text-zinc-100">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>
          <button type="button" className="quick-add-bar" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}>
            <Plus size={15} /> ADD TO BAG <span className="ml-auto">SIZE L</span>
          </button>
        </div>
      </motion.article>
      {modalOpen && <ProductModal product={product} onClose={() => setModalOpen(false)} />}
    </>
  );
}
