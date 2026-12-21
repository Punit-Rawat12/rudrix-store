"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle, PackageCheck, RefreshCw, Truck } from "lucide-react";
import { useState } from "react";

const details = [
  {
    title: "Shipping",
    icon: Truck,
    text: "Pan-India delivery. Demo estimate: dispatch in 2–4 business days, then 3–7 days in transit. Final timelines will be confirmed at launch.",
  },
  {
    title: "Returns & exchange",
    icon: RefreshCw,
    text: "Demo policy placeholder: exchange requests can be made within 7 days of delivery, subject to availability. Items must be unworn and in their original condition.",
  },
  {
    title: "Support",
    icon: PackageCheck,
    text: "For questions about your order, fit, or the collection, reach our team directly on WhatsApp. We’ll get back to you as soon as possible.",
  },
];

export function AboutAccordions() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="about-accordion">
      {details.map((item, index) => {
        const Icon = item.icon;
        const open = active === index;
        return (
          <div className="accordion-item" key={item.title}>
            <button type="button" className="accordion-trigger" aria-expanded={open} onClick={() => setActive(open ? null : index)}>
              <span className="flex items-center gap-4">
                <Icon size={16} strokeWidth={1.5} className={open ? "text-red-500" : "text-zinc-500"} />
                <span>{item.title}</span>
              </span>
              <ChevronDown size={16} className={`accordion-chevron ${open ? "rotate-180 text-white" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="accordion-copy">{item.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <p className="mt-4 text-[10px] leading-5 text-zinc-600">DEMO STOREFRONT — shipping, return and exchange policy details are placeholders and will be updated before launch.</p>
      <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="whatsapp-cta mt-7">
        <MessageCircle size={16} /> Chat with us on WhatsApp
      </a>
    </div>
  );
}
