import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import { ProductDetails } from "@/components/product-details";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <Link href="/collection" className="mb-7 inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-zinc-500 transition hover:text-white">
        <ArrowLeft size={14} /> Back to collection
      </Link>
      <ProductDetails product={product} />
    </div>
  );
}
