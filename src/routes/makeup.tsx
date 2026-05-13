import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/makeup")({
  head: () => ({
    meta: [
      { title: "Makeup · LunaWalle Beauty" },
      { name: "description", content: "Editorial color, soft finishes, made for the way you glow." },
      { property: "og:title", content: "Makeup — LunaWalle" },
      { property: "og:description", content: "The LunaWalle makeup edit." },
    ],
  }),
  component: () => {
    const list = products.filter((p) => ["Makeup", "Lip Care"].includes(p.category));
    return (
      <>
        <PageHeader eyebrow="Editorial color" title="Makeup Collection" subtitle="Buttery textures, modern finishes, and shades made for every glow." />
        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </section>
      </>
    );
  },
});
