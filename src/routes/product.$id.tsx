import { createFileRoute, Link, notFound, useRouter } from '@tanstack/react-router'
import { products as staticProducts, type Product } from "@/lib/data";
import { productApi } from "@/lib/api";
import { Heart, Minus, Plus, Star, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/product/$id")({
  loader: async ({ params }) => {
    try {
      const product = await productApi.getProduct(params.id);
      return { product };
    } catch (error) {
      console.error("Failed to fetch product, using fallback", error);
      const product = staticProducts.find((p) => p.id === params.id);
      if (!product) throw notFound();
      return { product };
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Product"} · LunaWalle Beauty` },
      { name: "description", content: loaderData?.product.description ?? "LunaWalle Beauty product" },
      { property: "og:title", content: loaderData?.product.name ?? "LunaWalle Beauty" },
      { property: "og:description", content: loaderData?.product.description ?? "" },
      { property: "og:image", content: loaderData?.product.image ?? "" },
    ],
  }),
  component: ProductPage,
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="mx-auto max-w-xl px-6 py-32 text-center">
        <p>{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-4 underline">Retry</button>
      </div>
    );
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Product not found</h1>
      <Link to="/shop" className="mt-4 inline-block underline">Back to shop</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const related = staticProducts.filter((p) => p.id !== (product as any).id).slice(0, 4);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-8 pb-16 grid lg:grid-cols-2 gap-12">
        <div>
          <div
            className="relative aspect-square overflow-hidden rounded-[2rem] bg-gradient-luxe shadow-luxe cursor-zoom-in"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <img
              src={product.image}
              alt={product.name}
              className={`h-full w-full object-cover transition-transform duration-700 ${zoom ? "scale-125" : "scale-100"}`}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <button key={i} className="aspect-square overflow-hidden rounded-2xl border border-border hover:border-foreground transition">
                <img src={product.image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{product.category}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{product.tagline}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-current text-gold" : "text-muted-foreground"}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="mt-6 text-3xl font-display">${product.price}</p>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center"><Plus className="h-4 w-4" /></button>
            </div>
            <button className="flex-1 rounded-full bg-primary text-primary-foreground py-4 font-medium shadow-luxe hover:opacity-95 transition">Add to Bag · ${product.price * qty}</button>
            <button aria-label="Wishlist" className="grid h-12 w-12 place-items-center rounded-full border border-border hover:bg-accent/40"><Heart className="h-4 w-4" /></button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
            {([
              { I: Truck, t: "Free Express" },
              { I: ShieldCheck, t: "30-Day Returns" },
              { I: Sparkles, t: "Cruelty Free" },
            ]).map(({ I, t }) => (
              <div key={t} className="rounded-2xl glass p-4 flex flex-col items-center gap-2 text-center">
                <I className="h-4 w-4" />
                <span>{t}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl glass p-6">
            <h3 className="font-display text-xl">Key Ingredients</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.ingredients.map((i: string) => (
                <li key={i} className="rounded-full bg-background/70 px-3 py-1.5 text-xs">{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal><h2 className="font-display text-3xl sm:text-4xl">You may also love</h2></Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </>
  );
}
