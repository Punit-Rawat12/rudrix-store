"use client";

import { useState } from "react";

export function Logo({ className = "" }: { className?: string }) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <a href="/" className={`brand-logo ${imageMissing ? "logo-fallback" : ""} ${className}`} aria-label="RUDRIX home">
      {!imageMissing && <img src="/rudrix-logo.png" alt="RUDRIX Clothing In" className="mix-blend-screen" onError={() => setImageMissing(true)} />}
      {imageMissing && <span className="logo-wordmark" aria-hidden="true">RUDRIX<span>/</span></span>}
    </a>
  );
}

export function HeroLogo() {
  const [imageMissing, setImageMissing] = useState(false);
  return imageMissing ? (
    <div className="hero-fallback" aria-label="RUDRIX">RUDRI<span>X</span></div>
  ) : (
    <img
      src="/rudrix-logo.png"
      alt="RUDRIX"
      className="hero-logo mix-blend-screen"
      onError={() => setImageMissing(true)}
    />
  );
}
