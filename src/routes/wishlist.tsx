import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist · LunaWalle Beauty" },
      { name: "description", content: "Your saved LunaWalle Beauty favorites." },
      { property: "og:title", content: "Wishlist — LunaWalle" },
      { property: "og:description", content: "Your saved LunaWalle favorites." },
    ],
  }),
  component: () => {
    const list = products.slice(0, 5);
    return (
      <>
        <PageHeader eyebrow="Saved for later" title="Your Wishlist" subtitle="The pieces you can't stop thinking about." />
        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </section>
      </>
    );
  },
});
