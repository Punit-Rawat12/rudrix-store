"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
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
        <div className="product-image-wrap">
          <Link href={`/product/${product.id}`} className="block h-full w-full" aria-label={`Open ${product.name}`}>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              loading={index > 1 ? "lazy" : "eager"}
            />
          </Link>
          <span className="product-number">{String(index + 1).padStart(2, "0")}</span>
          {product.label && <span className="product-label">{product.label}</span>}
          <span className="product-size-float">SIZE L ONLY</span>
          <button type="button" className="image-view" onClick={() => setModalOpen(true)}>
            <ArrowUpRight size={14} /> QUICK VIEW
          </button>
        </div>
        <div className="product-card-info">
          <div>
            <p className="product-category">{product.category.split("·")[0].toUpperCase()}</p>
            <div className="product-title-row">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="product-title"
              >
                {product.name}
              </button>
            </div>
            <div className="product-price-row">
              <strong>₹{product.price.toLocaleString("en-IN")}.00</strong>
              <del>₹{(product.originalPrice ?? product.price + 700).toLocaleString("en-IN")}.00</del>
              <span>{Math.round((1 - product.price / (product.originalPrice ?? product.price + 700)) * 100)}% OFF</span>
            </div>
            <div className="product-card-actions">
              <span>SIZE: L</span>
              <button type="button" onClick={() => addToCart(product)}>ADD TO CART</button>
            </div>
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
