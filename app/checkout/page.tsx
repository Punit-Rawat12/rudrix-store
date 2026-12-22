"use client";

import Link from "next/link";
import { ArrowLeft, Check, Copy, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import type { CustomerAddress, StoreOrder } from "@/lib/orders";
import { useStore } from "@/context/store-context";

const emptyAddress: CustomerAddress = {
  name: "",
  phone: "",
  email: "",
  house: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
};

export default function CheckoutPage() {
  const { cart, subtotal, placeOrder, hydrated } = useStore();
  const [address, setAddress] = useState<CustomerAddress>(emptyAddress);
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState<StoreOrder | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField(field: keyof CustomerAddress, value: string) {
    setAddress((current) => ({ ...current, [field]: value }));
  }

  function pay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length || processing) return;
    setProcessing(true);
    window.setTimeout(() => {
      const order: StoreOrder = {
        id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
        phone: address.phone,
        items: cart.map((item) => ({ ...item })),
        total: subtotal,
        address: { ...address },
        status: "Placed",
        createdAt: new Date().toISOString(),
      };
      placeOrder(order);
      setConfirmed(order);
      setProcessing(false);
    }, 1500);
  }

  async function copyOrderId() {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(confirmed.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the order ID.", error);
    }
  }

  if (confirmed) {
    const orderItemsText = confirmed.items.map((item) => `${item.name} (Size: L) × ${item.quantity}`).join(", ");
    const whatsappText = `Hi RUDRIX! My order ${confirmed.id} is confirmed. Items: ${orderItemsText}. Total: ₹${confirmed.total.toLocaleString("en-IN")}.`;
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-green-800 bg-green-950/40 text-green-400"><Check size={28} /></span>
        <p className="eyebrow mt-7">PAYMENT DEMO COMPLETE</p>
        <h1 className="section-heading mt-3 text-4xl sm:text-5xl">You&apos;re in.</h1>
        <p className="mt-3 text-sm text-zinc-400">Your RUDRIX order has been placed successfully.</p>
        <div className="mt-8 border border-line bg-[#0d0d0d] p-6 sm:p-8">
          <p className="text-[10px] tracking-[.18em] text-zinc-500">YOUR ORDER ID</p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="font-display text-3xl font-bold text-white">{confirmed.id}</span>
            <button type="button" className="icon-button" aria-label="Copy order ID" onClick={copyOrderId}>{copied ? <Check size={17} /> : <Copy size={17} />}</button>
          </div>
          <p className="mt-3 text-xs text-zinc-500">Track anytime on the My Orders page using your Order ID &amp; Phone Number.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`https://wa.me/919876543210?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#168c54] px-4 text-xs font-semibold text-white transition hover:bg-[#127346]">Send order on WhatsApp</a>
            <Link href="/orders" className="button-outline flex-1">Track order</Link>
          </div>
        </div>
        <Link href="/collection" className="mt-7 inline-flex text-xs text-zinc-500 hover:text-white">Continue exploring</Link>
      </div>
    );
  }

  if (hydrated && cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="eyebrow">CHECKOUT</p>
        <h1 className="section-heading mt-3 text-4xl">Your bag is empty.</h1>
        <p className="mt-3 text-sm text-zinc-500">Add a piece from the collection to get started.</p>
        <Link href="/collection" className="button-primary mt-7">Shop the collection</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link href="/collection" className="mb-6 inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14} /> Back to collection</Link>
      <div className="mb-8">
        <p className="eyebrow">PREPAID ORDERS ONLY</p>
        <h1 className="section-heading mt-2 text-4xl">Finish your order.</h1>
        <p className="mt-2 text-xs text-zinc-500">20% OFF ON PREPAID ORDERS — secure checkout simulation.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
        <form onSubmit={pay} className="space-y-7">
          <section>
            <h2 className="mb-4 border-b border-line pb-3 font-display text-lg font-bold text-zinc-100">01 / Contact</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" placeholder="Your name" required value={address.name} onChange={(value) => updateField("name", value)} />
              <Field label="10-digit phone number" placeholder="9876543210" required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={address.phone} onChange={(value) => updateField("phone", value.replace(/\D/g, ""))} />
              <div className="sm:col-span-2"><Field label="Email (optional)" placeholder="you@example.com" type="email" value={address.email ?? ""} onChange={(value) => updateField("email", value)} /></div>
            </div>
          </section>
          <section>
            <h2 className="mb-4 border-b border-line pb-3 font-display text-lg font-bold text-zinc-100">02 / Delivery address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><Field label="House / flat no." placeholder="Flat, building, floor" required value={address.house} onChange={(value) => updateField("house", value)} /></div>
              <div className="sm:col-span-2"><Field label="Street / area" placeholder="Street, locality" required value={address.street} onChange={(value) => updateField("street", value)} /></div>
              <Field label="City" placeholder="City" required value={address.city} onChange={(value) => updateField("city", value)} />
              <Field label="State" placeholder="State" required value={address.state} onChange={(value) => updateField("state", value)} />
              <Field label="Pincode" placeholder="6-digit pincode" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={address.pincode} onChange={(value) => updateField("pincode", value.replace(/\D/g, ""))} />
            </div>
          </section>
          <button type="submit" disabled={processing || !hydrated} className="button-primary w-full sm:w-auto sm:min-w-[240px] disabled:cursor-not-allowed disabled:opacity-60">
            <ShieldCheck size={16} /> Pay Now (Demo) · ₹{subtotal.toLocaleString("en-IN")}
          </button>
          <p className="text-[10px] text-zinc-600">Demo only. No real payment method or gateway is connected.</p>
        </form>

        <aside className="checkout-summary h-fit p-5 sm:p-6 lg:sticky lg:top-24">
          <p className="eyebrow">YOUR ORDER</p>
          <h2 className="mt-2 font-display text-xl font-bold text-white">Order summary</h2>
          <div className="mt-5 space-y-4">
            {cart.map((item) => (
              <div key={item.productId} className="flex gap-3">
                <img src={item.image} alt={item.name} className="h-16 w-14 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-zinc-200">{item.name}</p>
                  <p className="mt-1 text-[10px] text-zinc-500">Size: L · Qty {item.quantity}</p>
                </div>
                <p className="text-xs text-zinc-300">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs">
            <div className="flex justify-between text-zinc-500"><span>Original value</span><span>₹{Math.round(subtotal / 0.8).toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between text-red-400"><span>Prepaid discount (20%)</span><span>−₹{(Math.round(subtotal / 0.8) - subtotal).toLocaleString("en-IN")}</span></div>
            <div className="flex justify-between text-zinc-500"><span>Shipping</span><span>Calculated at launch</span></div>
            <div className="mt-3 flex justify-between border-t border-line pt-4 text-sm font-semibold text-white"><span>Total payable</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
          </div>
        </aside>
      </div>

      {processing && (
        <motion.div className="payment-overlay" role="status" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="payment-panel" initial={{ opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .3 }}>
            <div className="spinner" />
            <p className="mt-6 font-display text-lg font-bold text-white">Processing payment</p>
            <p className="mt-2 text-xs leading-5 text-zinc-500">Connecting to the RUDRIX demo gateway…<br />Please keep this window open.</p>
            <div className="mt-6 flex justify-center gap-2 text-[9px] uppercase tracking-[.16em] text-zinc-600"><span>UPI</span><span>·</span><span>Cards</span><span>·</span><span>Demo mode</span></div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
  inputMode,
  pattern,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: string;
  inputMode?: "text" | "numeric" | "email" | "tel" | "url" | "search" | "decimal" | "none";
  pattern?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <input className="form-input" type={type} inputMode={inputMode} pattern={pattern} maxLength={maxLength} placeholder={placeholder} required={required} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
