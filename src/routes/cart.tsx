import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart · LunaWalle Beauty" },
      { name: "description", content: "Review your LunaWalle Beauty selections." },
      { property: "og:title", content: "Cart — LunaWalle" },
      { property: "og:description", content: "Your LunaWalle bag." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const [items, setItems] = useState(
    products.slice(0, 2).map((p) => ({ ...p, qty: 1 })),
  );
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 150 ? 0 : 12;
  return (
    <>
      <PageHeader eyebrow="Your bag" title="Shopping Cart" />
      <section className="mx-auto max-w-6xl px-6 pb-24 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 && (
            <div className="rounded-3xl glass p-12 text-center">
              <p className="text-muted-foreground">Your bag is empty.</p>
              <Link to="/shop" className="mt-4 inline-block underline">Continue shopping</Link>
            </div>
          )}
          {items.map((it) => (
            <div key={it.id} className="rounded-3xl glass p-4 sm:p-5 flex gap-5 items-center hover-lift">
              <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-luxe">
                <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{it.category}</p>
                <h3 className="font-display text-lg truncate">{it.name}</h3>
                <p className="text-sm text-muted-foreground">${it.price}</p>
              </div>
              <div className="flex items-center rounded-full border border-border">
                <button onClick={() => setItems((arr) => arr.map(x => x.id === it.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="grid h-9 w-9 place-items-center"><Minus className="h-3 w-3" /></button>
                <span className="w-7 text-center text-sm">{it.qty}</span>
                <button onClick={() => setItems((arr) => arr.map(x => x.id === it.id ? { ...x, qty: x.qty + 1 } : x))} className="grid h-9 w-9 place-items-center"><Plus className="h-3 w-3" /></button>
              </div>
              <button onClick={() => setItems((arr) => arr.filter(x => x.id !== it.id))} aria-label="Remove" className="grid h-9 w-9 place-items-center rounded-full hover:bg-accent/40"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
        <aside className="rounded-3xl glass p-6 h-fit shadow-soft sticky top-28">
          <h3 className="font-display text-2xl">Summary</h3>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping}`}</dd></div>
            <div className="flex justify-between border-t border-border pt-3 font-medium"><dt>Total</dt><dd>${(subtotal + shipping).toFixed(2)}</dd></div>
          </dl>
          <button className="mt-6 w-full rounded-full bg-primary text-primary-foreground py-4 font-medium shadow-luxe hover:opacity-95 transition">Checkout</button>
          <p className="mt-3 text-xs text-muted-foreground text-center">Free express shipping over $150</p>
        </aside>
      </section>
    </>
  );
}
