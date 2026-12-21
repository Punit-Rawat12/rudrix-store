import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080808]">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <Logo className="h-12 w-[100px]" />
        <p className="text-xs tracking-wide text-zinc-500">
          CLOTHING IN. MADE FOR THE UNMOVED.
        </p>
        <div className="flex gap-5 text-xs text-zinc-400">
          <Link href="/about" className="transition hover:text-white">Shipping & returns</Link>
          <Link href="/orders" className="transition hover:text-white">Track order</Link>
        </div>
        <p className="text-xs text-zinc-600">© 2026 RUDRIX. Demo storefront.</p>
      </div>
    </footer>
  );
}
