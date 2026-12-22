import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { CartDrawer } from "@/components/cart-drawer";
import { StoreProvider } from "@/context/store-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "RUDRIX — Clothing In",
  description: "Light streetwear storefront. Limited run. Shop the RUDRIX Drop 01 collection.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Navbar />
          <main className="min-h-[65vh]">{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
