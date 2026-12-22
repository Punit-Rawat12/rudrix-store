"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const marquee = "DROP 01 IS HERE! 20% OFF ON PREPAID ORDERS • ";

export function HomeHero() {
  return (
    <section className="relative h-[78vh] w-full overflow-hidden bg-neutral-950 text-white md:h-[85vh]">
      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=92"
        alt="RUDRIX editorial streetwear"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden="true" />
      <motion.div
        className="relative z-10 flex h-full flex-col items-start justify-end px-6 pb-14 text-left md:px-14"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.h1
          className="hero-rudrix !text-white text-6xl font-bold uppercase leading-none tracking-[0.14em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] md:text-8xl"
          style={{ color: "#FFFFFF", opacity: 1 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          RUDRIX
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <Link
            href="/collection"
            className="mt-5 inline-flex items-center gap-2 bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.25em] !text-black shadow-md transition hover:bg-neutral-100"
          >
            SHOP NOW <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function MarqueeStrip() {
  return (
    <div className="marquee-band" aria-label="RUDRIX Clothing In. Drop 01 Live. 240 GSM Heavyweight. Size L Only. Pan-India Shipping.">
      <motion.div
        className="marquee-track"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <span>{marquee.repeat(3)}</span>
        <span>{marquee.repeat(3)}</span>
      </motion.div>
    </div>
  );
}

export function ManifestoBand() {
  return (
    <section className="manifesto-band">
      <p className="eyebrow">THE RUDRIX CODE</p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        NO RESTOCKS.<br />
        NO NOISE.<br />
        <span>JUST PRESENCE.</span>
      </motion.h2>
      <p>Five pieces. One moment. When it&apos;s gone, it&apos;s gone.</p>
    </section>
  );
}
