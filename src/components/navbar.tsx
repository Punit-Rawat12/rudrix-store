"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/store-context";

const links = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/orders", label: "My Orders" },
];

export function Navbar() {
  const { cartCount, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const pathname = usePathname();

  return (
    <>
    <div className="announcement-strip">DROP 01 IS HERE! GET 25% OFF ON PREPAID ORDERS <span>•</span> SIZE L ONLY</div>
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="nav-wordmark" aria-label="RUDRIX home">
          RUDRIX<span>/</span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`nav-link ${pathname === link.href ? "nav-link-active" : ""}`}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(true)}>
            <Search size={19} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="icon-button relative"
            aria-label={`Open cart, ${cartCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={20} strokeWidth={1.7} />
            <span className="count-badge">{cartCount}</span>
          </button>
          <button
            type="button"
            className="icon-button md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="mobile-nav md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`mobile-nav-link ${pathname === link.href ? "text-white" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
          <button type="button" className="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={22} /></button>
          <div className="search-panel">
            <p className="eyebrow">SEARCH RUDRIX</p>
            <div className="search-input-row">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tees, hoodies..." autoFocus />
            </div>
            {search && (
              <Link href="/collection" className="search-result" onClick={() => setSearchOpen(false)}>
                View all results for “{search}”
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
    </>
  );
}
