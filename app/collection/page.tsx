"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function CollectionPage() {
  const [filter, setFilter] = useState("ALL");
  const filters = ["ALL", "TEES", "HOODIES", "CREWNECKS"];

  const filteredProducts = useMemo(() => {
    if (filter === "ALL") return products;
    if (filter === "TEES") return products.filter((product) => product.name.toLowerCase().includes("tee"));
    if (filter === "HOODIES") return products.filter((product) => product.name.toLowerCase().includes("hoodie"));
    return products.filter((product) => product.name.toLowerCase().includes("crewneck"));
  }, [filter]);

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-9 border-b border-white/[0.08] pb-7 sm:mb-12 sm:pb-9">
        <p className="eyebrow">DROP 01 <span className="text-zinc-600">/</span> LIMITED ARCHIVE</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="section-heading text-4xl sm:text-5xl">The archive.</h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-500">Five considered silhouettes. One limited release. Nothing made to blend in.</p>
          </div>
          <span className="size-pill">ALL PIECES · SIZE L ONLY</span>
        </div>
      </div>
      <div className="collection-toolbar">
        <div className="collection-filters" aria-label="Collection filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span>{filteredProducts.length} PRODUCTS</span>
      </div>
      <div className="editorial-grid collection-grid">
        {filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
      <p className="mt-8 border-l border-red-800/60 pl-4 text-xs text-zinc-500">Every piece in Drop 01 is currently available in Large (L) only.</p>
    </div>
  );
}
