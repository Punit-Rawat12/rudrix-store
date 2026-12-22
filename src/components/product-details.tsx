"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store-context";

export function ProductDetails({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();

  return (
    <section className="product-detail">
      <div className="product-detail-image">
        <img src={product.image} alt={product.name} />
        {product.label && <span className="product-label">{product.label}</span>}
      </div>
      <div className="product-detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="product-detail-price">₹{product.price.toLocaleString("en-IN")}</p>
        <p className="product-detail-description">{product.description}</p>
        <div className="product-detail-spec">
          <span>FABRIC</span>
          <p>{product.fabric}</p>
        </div>
        <div className="product-detail-spec">
          <span>FIT</span>
          <p>{product.fit}</p>
        </div>
        <div className="product-detail-actions">
          <span className="size-pill">SIZE L · LARGE</span>
          <div className="quantity-control">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button>
            <span>{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={14} /></button>
          </div>
        </div>
        <button
          type="button"
          className="button-primary mt-6 w-full"
          onClick={() => addToCart(product, quantity)}
        >
          Add to bag · ₹{(product.price * quantity).toLocaleString("en-IN")}
        </button>
        <p className="product-detail-note">Limited archive — available in Large (L) only.</p>
      </div>
    </section>
  );
}
