import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.7fr_repeat(4,1fr)] lg:px-12">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-14 w-[120px]" />
          <p className="footer-tagline">Heavyweight. Relentless.</p>
          <p className="footer-newsletter-label">JOIN THE DROP LIST</p>
          <form className="newsletter">
            <input type="email" aria-label="Email address" placeholder="Email address" />
            <button type="submit" aria-label="Subscribe">→</button>
          </form>
        </div>
        <div className="footer-links"><b>SHOP</b><Link href="/collection">Drop 01</Link><Link href="/collection">All Products</Link></div>
        <div className="footer-links"><b>ABOUT</b><Link href="/about">Our Story</Link></div>
        <div className="footer-links"><b>HELP</b><Link href="/orders">Track My Order</Link><Link href="/about">Returns</Link><a href="https://wa.me/919876543210">Contact</a></div>
        <div className="footer-links"><b>LEGAL</b><Link href="/about">Privacy</Link><Link href="/about">Terms</Link><Link href="/about">Refunds</Link></div>
      </div>
      <div className="footer-bottom">RUDRIX® • INDIA • © 2026 RUDRIX CLOTHING IN</div>
    </footer>
  );
}
