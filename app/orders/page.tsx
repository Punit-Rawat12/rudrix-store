"use client";

import { Check, Package, Search } from "lucide-react";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import type { StoreOrder } from "@/lib/orders";
import { useStore } from "@/context/store-context";

const steps: StoreOrder["status"][] = ["Placed", "Packed", "Shipped", "Delivered"];

export default function OrdersPage() {
  const { orders, hydrated } = useStore();
  const [orderId, setOrderId] = useState("RX-1042");
  const [phone, setPhone] = useState("9876543210");
  const [order, setOrder] = useState<StoreOrder | null>(null);
  const [searched, setSearched] = useState(false);

  function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = orders.find(
      (item) => item.id.toLowerCase() === orderId.trim().toLowerCase() && item.phone === phone.trim(),
    );
    setOrder(match ?? null);
    setSearched(true);
  }

  const activeStep = order ? steps.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">RUDRIX / ORDER TERMINAL</p>
        <h1 className="section-heading mt-3 text-4xl sm:text-5xl">Track the drop.</h1>
        <p className="mt-3 text-sm text-zinc-500">No account needed. Enter your order ID and checkout phone number.</p>
      </div>
      <form onSubmit={lookup} className="order-terminal mx-auto mt-8 grid max-w-xl gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6">
        <label>
          <span className="form-label">Order ID</span>
          <input required className="form-input" placeholder="e.g. RX-1042" value={orderId} onChange={(event) => setOrderId(event.target.value)} />
        </label>
        <label>
          <span className="form-label">Phone number</span>
          <input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} className="form-input" placeholder="10-digit number" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))} />
        </label>
        <button type="submit" className="button-primary sm:min-h-[46px]"><Search size={15} /> Track</button>
      </form>

      {!hydrated && <p className="mt-8 text-center text-xs text-zinc-500">Loading demo orders…</p>}
      {searched && !order && (
        <div className="mx-auto mt-6 max-w-xl border border-red-900/60 bg-red-950/20 p-4 text-sm text-red-200">
          We couldn’t find a matching order. Check the Order ID and phone number and try again.
        </div>
      )}
      {order && (
        <motion.section
          className="order-terminal mt-8 p-5 sm:p-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="text-xs text-zinc-500">ORDER ID</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">{order.id}</h2>
              <p className="mt-1 text-xs text-zinc-600">Placed {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
            <span className="inline-flex items-center gap-2 border border-red-900/60 bg-red-950/30 px-3 py-2 text-xs text-red-200"><Package size={14} /> {order.status}</span>
          </div>
          <div className="flex items-start px-2 py-8">
            {steps.map((step, index) => (
              <div key={step} className="flex flex-1 items-start last:flex-none">
                <div className="flex min-w-[52px] flex-col items-center gap-2">
                  <motion.span
                    className={`step-dot ${index <= activeStep ? "complete" : ""}`}
                    initial={{ scale: 0.7, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.12, type: "spring", stiffness: 280, damping: 20 }}
                  >{index <= activeStep ? <Check size={13} /> : index + 1}</motion.span>
                  <span className={`text-center text-[9px] sm:text-[10px] ${index <= activeStep ? "text-zinc-200" : "text-zinc-600"}`}>{step}</span>
                </div>
                {index < steps.length - 1 && <span className={`step-line mt-[13px] ${index < activeStep ? "complete" : ""}`} />}
              </div>
            ))}
          </div>
          <div className="grid gap-6 border-t border-line pt-5 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[.15em] text-zinc-400">Items ordered</h3>
              <div className="mt-3 space-y-3">
                {order.items.map((item, index) => (
                  <div key={`${item.productId}-${index}`} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-14 w-12 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-zinc-200">{item.name}</p>
                      <p className="mt-1 text-xs text-zinc-500">Size: L · Qty {item.quantity}</p>
                    </div>
                    <p className="text-sm text-zinc-300">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="sm:min-w-[180px]">
              <h3 className="text-xs font-semibold uppercase tracking-[.15em] text-zinc-400">Delivery address</h3>
              <p className="mt-3 text-xs leading-6 text-zinc-400">{order.address.name}<br />{order.address.house}, {order.address.street}<br />{order.address.city}, {order.address.state} {order.address.pincode}</p>
              <p className="mt-1 text-xs text-zinc-500">+91 {order.address.phone}</p>
            </div>
          </div>
          <div className="mt-5 flex justify-between border-t border-line pt-5 text-sm">
            <span className="text-zinc-400">Total paid</span>
            <span className="font-semibold text-white">₹{order.total.toLocaleString("en-IN")}</span>
          </div>
        </motion.section>
      )}
      {!searched && hydrated && (
        <p className="mt-6 text-center text-xs text-zinc-600">Try the sample order: RX-1042 · 9876543210</p>
      )}
    </div>
  );
}
