import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutAccordions } from "@/components/about-accordions";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <section className="grid gap-10 border-b border-white/[0.08] pb-12 md:grid-cols-[1.1fr_.9fr] md:items-center md:gap-16 md:pb-16">
        <div>
          <p className="eyebrow">THE RUDRIX POINT OF VIEW</p>
          <h1 className="section-heading mt-4 text-4xl leading-tight sm:text-6xl">Clothing in.<br /><span className="text-zinc-500">Noise out.</span></h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400">
            RUDRIX is an independent streetwear label made for people who never needed permission to take up space. We believe the strongest statement is the one you wear your way: considered fits, heavyweight fabric, and a little edge in every detail.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
            Drop 01 is our starting point — a limited collection of everyday uniforms built to outlast the moment. No mass noise. Just pieces that feel like you.
          </p>
          <Link href="/collection" className="button-primary mt-7">Explore Drop 01 <ArrowUpRight size={15} /></Link>
        </div>
        <div className="about-emblem">
          <span className="about-emblem-index">EST. / DROP 01</span>
          <img src="/rudrix-logo.png" alt="RUDRIX serpent and wordmark" className="about-logo mix-blend-screen" />
          <div className="about-emblem-caption">
            <p className="font-display text-3xl font-bold tracking-widest text-white">R / 01</p>
            <p className="mt-1 text-[9px] tracking-[.24em] text-zinc-400">MADE FOR THE UNMOVED</p>
          </div>
        </div>
      </section>

      <section className="grid gap-10 py-12 sm:py-16 md:grid-cols-[.8fr_1.2fr] md:gap-20">
        <div>
          <p className="eyebrow">THE DETAILS</p>
          <h2 className="section-heading mt-3 text-3xl">Consider it covered.</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">The details matter. Find the essentials on delivery, exchanges and getting in touch.</p>
        </div>
        <AboutAccordions />
      </section>
    </div>
  );
}
