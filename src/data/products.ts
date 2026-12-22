export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  fabric: string;
  gsm: string;
  fit: string;
  label?: string;
  originalPrice?: number;
};

export const products: Product[] = [
  {
    id: "void-oversized-tee",
    name: "Void Oversized Tee",
    category: "Heavyweight cotton · 240 GSM",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    description:
      "A heavyweight essential with a relaxed drop shoulder and a silhouette built for everyday rotation.",
    fabric: "100% premium cotton · 240 GSM · garment washed",
    gsm: "240 GSM",
    fit: "Relaxed drop-shoulder — Size L only",
    label: "BESTSELLER",
    originalPrice: 1699,
  },
  {
    id: "nightfall-hoodie",
    name: "Nightfall Hoodie",
    category: "Brushed fleece · 360 GSM",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85",
    description:
      "A structured, oversized layer with a warm brushed interior and a clean, low-key finish.",
    fabric: "Cotton-rich brushed fleece · 360 GSM · ribbed cuffs",
    gsm: "360 GSM",
    fit: "Oversized fleece fit — Size L only",
    label: "LIMITED DROP",
    originalPrice: 2699,
  },
  {
    id: "after-hours-tee",
    name: "After Hours Graphic Tee",
    category: "Relaxed fit · 220 GSM",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85",
    description:
      "Made for the hours after dark. A soft, relaxed cotton tee with a statement graphic finish.",
    fabric: "100% cotton · 220 GSM · screen-printed graphic",
    gsm: "220 GSM",
    fit: "Relaxed drop-shoulder — Size L only",
    originalPrice: 1699,
  },
  {
    id: "redline-crewneck",
    name: "Redline Crewneck",
    category: "Structured fleece · 320 GSM",
    price: 1699,
    image:
      "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=1000&q=85",
    description:
      "A clean crewneck cut with room to move, finished with a subtle hit of RUDRIX red.",
    fabric: "Cotton-blend fleece · 320 GSM · brushed inner face",
    gsm: "320 GSM",
    fit: "Relaxed crewneck fit — Size L only",
    originalPrice: 2399,
  },
  {
    id: "shadow-essential-tee",
    name: "Shadow Essential Tee",
    category: "Everyday oversized · 200 GSM",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=85",
    description:
      "The everyday uniform, stripped back. A breathable oversized shape in an all-black finish.",
    fabric: "100% cotton · 200 GSM · pre-shrunk for shape retention",
    gsm: "200 GSM",
    fit: "Relaxed drop-shoulder — Size L only",
    originalPrice: 1699,
  },
];
