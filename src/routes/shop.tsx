import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from "react";
import { products as staticProducts, categories as staticCategories, type Product } from "@/lib/data";
import { productApi, categoryApi } from "@/lib/api";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";
import { Search } from "lucide-react";

export const Route = createFileRoute("/shop")({
  loader: async () => {
    try {
      const [products, categories] = await Promise.all([
        productApi.getProducts(),
        categoryApi.getCategories(),
      ]);
      return { products, categories };
    } catch (error) {
      console.error("Failed to fetch shop data, using fallback", error);
      return { products: staticProducts, categories: staticCategories };
    }
  },
  head: () => ({
    meta: [
      { title: "Shop · LunaWalle Beauty" },
      { name: "description", content: "Shop the full LunaWalle Beauty edit—skincare, makeup, hair and beauty tools." },
      { property: "og:title", content: "Shop — LunaWalle Beauty" },
      { property: "og:description", content: "The full LunaWalle Beauty edit." },
    ],
  }),
  component: ShopPage,
});


function ShopPage() {
  const { products, categories } = Route.useLoaderData() as { products: Product[], categories: any[] };
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Featured");

  const filtered = useMemo(() => {
    let list = products.filter(
      (p: any) =>
        (cat === "All" || p.category === cat) &&
        (q === "" || p.name.toLowerCase().includes(q.toLowerCase())),
    );
    if (sort === "Price · Low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price · High") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Top Rated") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [q, cat, sort, products]);

  return (
    <>
      <PageHeader eyebrow="The Shop" title="Every formula, every finish." subtitle="A complete edit of LunaWalle skincare, makeup, hair and tools." />
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="glass rounded-3xl p-4 sm:p-5 flex flex-wrap gap-3 items-center justify-between shadow-soft">
          <div className="flex items-center gap-2 flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent flex-1 outline-none text-sm py-2"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...categories.map((c) => c.name)].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-widest transition ${
                  cat === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-background/60 hover:bg-accent/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full bg-background/60 px-4 py-2 text-sm border border-border"
          >
            {["Featured", "Price · Low", "Price · High", "Top Rated"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20">No products match your search.</p>
        )}
      </section>
    </>
  );
}
