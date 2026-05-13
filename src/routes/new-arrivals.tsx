import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals · LunaWalle Beauty" },
      { name: "description", content: "Just landed at LunaWalle Beauty—the newest formulas from our Provence atelier." },
      { property: "og:title", content: "New Arrivals — LunaWalle" },
      { property: "og:description", content: "Just landed at LunaWalle." },
    ],
  }),
  component: () => {
    const list = products.filter((p) => p.badge === "New" || p.badge === "Limited").concat(products.slice(0, 4));
    return (
      <>
        <PageHeader eyebrow="Just landed" title="New Arrivals" subtitle="Fresh from the Provence atelier—the latest LunaWalle obsessions." />
        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id + i} product={p} index={i} />)}
        </section>
      </>
    );
  },
});
