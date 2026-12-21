import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function CollectionPage() {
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
      <div className="editorial-grid collection-grid">
        {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
      <p className="mt-8 border-l border-red-800/60 pl-4 text-xs text-zinc-500">Every piece in Drop 01 is currently available in Large (L) only.</p>
    </div>
  );
}
