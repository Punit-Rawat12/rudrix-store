"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { products } from "@/data/products";

const marquee = "DROP 01 IS HERE! 25% OFF ON PREPAID • SIZE L ONLY • ";

export function HomeHero() {
  return (
    <section className="relative min-h-[75vh] w-full overflow-hidden bg-neutral-950 text-white">
      <img
        src={products[0].image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" aria-hidden="true" />
      <motion.div
        className="relative z-10 mx-auto flex h-full min-h-[75vh] w-full max-w-7xl flex-col items-start justify-end px-6 pb-12 text-left md:px-12 md:pb-16"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="mb-2 text-[11px] uppercase tracking-[0.25em] text-neutral-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          DROP 01 • SIZE L ONLY
        </motion.p>
        <motion.h1
          className="mb-5 text-4xl font-bold uppercase leading-none tracking-tight text-white md:text-6xl"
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
            className="inline-flex items-center bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-neutral-200"
          >
            SHOP NOW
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
