import Link from "next/link";
import { ArrowRight, CreditCard, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { HomeHero, MarqueeStrip } from "@/components/home-editorial";

const collections = [
  {
    name: "DROP 01",
    href: "/collection",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "OVERSIZED TEES",
    href: "/collection",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "HOODIES",
    href: "/collection",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "LIMITED RUN",
    href: "/collection",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <MarqueeStrip />

      <section className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">SHOP BY COLLECTION</p>
            <h2 className="section-heading mt-3">SHOP BY COLLECTION</h2>
          </div>
          <Link href="/collection" className="hidden items-center gap-2 pb-1 text-[10px] tracking-[.16em] text-zinc-400 transition hover:text-white sm:inline-flex">
            VIEW ALL <ArrowRight size={14} />
          </Link>
        </div>
        <div className="collection-tiles">
          {collections.map((collection) => (
            <Link key={collection.name} href={collection.href} className="collection-tile">
              <img src={collection.image} alt="" loading="lazy" />
              <span>{collection.name}</span>
              <b>SHOP NOW <ArrowRight size={12} /></b>
            </Link>
          ))}
        </div>
      </section>

      <section id="lookbook" className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="eyebrow">EXPLORE LATEST COLLECTION</p>
            <h2 className="section-heading mt-3">THE NEW ARCHIVE</h2>
          </div>
          <Link href="/collection" className="hidden items-center gap-2 pb-1 text-[10px] tracking-[.16em] text-zinc-400 transition hover:text-white sm:inline-flex">
            VIEW THE COLLECTION <ArrowRight size={14} />
          </Link>
        </div>
        <div className="editorial-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
        <div className="view-all-wrap"><Link href="/collection" className="button-outline">VIEW ALL COLLECTION <ArrowRight size={14} /></Link></div>
      </section>

      <section className="campaign-banner">
        <div className="campaign-glow" />
        <p>RUDRIX LIMITED ARCHIVE / 2026</p>
        <h2>RDX&apos;26</h2>
        <Link href="/collection" className="button-primary">SHOP NOW <ArrowRight size={14} /></Link>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mb-8 text-center">
          <p className="eyebrow">MOST WANTED</p>
          <h2 className="section-heading mt-3">OUR BESTSELLERS</h2>
        </div>
        <div className="featured-grid">
          {products.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>

      <section className="promo-strip mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        {[
          ["UP TO 40% OFF", "DROP 01"],
          ["FLAT 25% PREPAID", "TEES"],
          ["LIMITED STOCK", "SIZE L ONLY"],
        ].map(([offer, title]) => (
          <Link href="/collection" className="promo-card" key={title}>
            <p>{offer}</p>
            <h3>{title}</h3>
            <span>SHOP NOW <ArrowRight size={12} /></span>
          </Link>
        ))}
      </section>

      <section className="service-strip">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-px bg-white/[0.07] lg:grid-cols-4">
          <div className="service-item"><Truck size={19} /><b>FREE SHIPPING</b><span>On Prepaid Orders</span></div>
          <div className="service-item"><RefreshCcw size={19} /><b>EASY EXCHANGES</b><span>Within 3 Days</span></div>
          <div className="service-item"><ShieldCheck size={19} /><b>ONLINE SUPPORT</b><span>24/7 via WhatsApp</span></div>
          <div className="service-item"><CreditCard size={19} /><b>FLEXIBLE PAYMENT</b><span>UPI, Cards & Netbanking</span></div>
        </div>
      </section>
      <a className="whatsapp-float" href="https://wa.me/919876543210" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3A13 13 0 0 0 5 22l-2 7 7-2A13 13 0 1 0 16 3Zm7.4 18.5c-.3.8-1.7 1.5-2.4 1.6-.7.1-1.5.1-2.4-.2-.6-.2-1.3-.4-2.2-.8-3.9-1.7-6.5-5.7-6.7-6-.2-.3-1.6-2.1-1.6-4s1-2.8 1.4-3.2c.4-.4.8-.5 1.1-.5h.8c.3 0 .6-.1.8.6.3.7 1 2.5 1.1 2.7.1.2.1.4 0 .7-.1.3-.2.5-.4.7l-.6.7c-.2.2-.4.4-.2.8.2.4 1 1.7 2.2 2.7 1.5 1.3 2.8 1.7 3.2 1.9.4.2.7.2.9-.1.3-.3 1-1.2 1.3-1.6.3-.4.5-.3.9-.2.4.2 2.4 1.1 2.8 1.3.4.2.7.3.8.5.1.2.1 1-.2 1.8Z"/></svg>
      </a>
    </>
  );
}
