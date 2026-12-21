import Link from "next/link";
import { ArrowRight, CreditCard, MapPin, MessageCircle } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { HomeHero, ManifestoBand, MarqueeStrip } from "@/components/home-editorial";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <MarqueeStrip />

      <section id="lookbook" className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="eyebrow">THE LIMITED ARCHIVE · 001</p>
            <h2 className="section-heading mt-3">Five pieces. No repeats.</h2>
          </div>
          <Link href="/collection" className="hidden items-center gap-2 pb-1 text-[10px] tracking-[.16em] text-zinc-400 transition hover:text-white sm:inline-flex">
            VIEW THE COLLECTION <ArrowRight size={14} />
          </Link>
        </div>
        <div className="editorial-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
        <Link href="/collection" className="button-outline mt-7 w-full sm:hidden">VIEW THE COLLECTION <ArrowRight size={14} /></Link>
      </section>

      <ManifestoBand />
      <section className="trust-strip">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-4 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="trust-item"><CreditCard size={16} /> Secure UPI &amp; Card Ready</div>
          <div className="trust-item"><MapPin size={16} /> Pan-India Shipping</div>
          <div className="trust-item"><MessageCircle size={16} /> Direct WhatsApp Support</div>
        </div>
      </section>
    </>
  );
}
