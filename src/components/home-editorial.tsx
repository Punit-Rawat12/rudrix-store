"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { HeroLogo } from "@/components/logo";

const marquee = "RUDRIX CLOTHING IN  •  DROP 01 LIVE  •  240 GSM HEAVYWEIGHT  •  SIZE L ONLY  •  PAN-INDIA SHIPPING  •  ";

export function HomeHero() {
  return (
    <section className="hero-stage">
      <motion.div
        className="hero-glow"
        aria-hidden="true"
        animate={{ opacity: [0.42, 0.7, 0.42], scale: [0.92, 1.06, 0.92] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="hero-content">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          DROP 01 <span>•</span> LIMITED ARCHIVE
        </motion.p>
        <motion.div
          className="hero-mark"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroLogo />
        </motion.div>
        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          Heavyweight silhouettes.<br />
          Built for the ones who move different.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <Link href="/collection" className="button-primary hero-cta">SHOP DROP 01 <ArrowRight size={15} /></Link>
          <span className="hero-size-pill">SIZE L ONLY <i /> 5 PIECES</span>
        </motion.div>
        <a href="#lookbook" className="hero-scroll"><ArrowDown size={13} /> SCROLL TO EXPLORE</a>
      </div>
      <span className="hero-index">R / ARCHIVE 001</span>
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
