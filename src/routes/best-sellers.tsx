import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/best-sellers")({
  head: () => ({
    meta: [
      { title: "Best Sellers · LunaWalle Beauty" },
      { name: "description", content: "Our most-loved beauty products, ranked by you." },
      { property: "og:title", content: "Best Sellers — LunaWalle" },
      { property: "og:description", content: "Most-loved LunaWalle beauty products." },
    ],
  }),
  component: () => {
    const list = [...products].sort((a, b) => b.reviews - a.reviews);
    return (
      <>
        <PageHeader eyebrow="Loved by all" title="Best Sellers" subtitle="The most-coveted formulas in our atelier, ranked by your love." />
        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </section>
      </>
    );
  },
});
