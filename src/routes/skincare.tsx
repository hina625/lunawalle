import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/skincare")({
  head: () => ({
    meta: [
      { title: "Skincare · LunaWalle Beauty" },
      { name: "description", content: "The LunaWalle skincare collection—serums, moisturizers, cleansers and tools." },
      { property: "og:title", content: "Skincare — LunaWalle" },
      { property: "og:description", content: "The LunaWalle skincare collection." },
    ],
  }),
  component: () => {
    const list = products.filter((p) => ["Serums", "Moisturizers", "Face Wash", "Beauty Tools"].includes(p.category));
    return (
      <>
        <PageHeader eyebrow="The Ritual" title="Skincare Collection" subtitle="High-performance, dermatologist-tested formulas for daily glow." />
        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </section>
      </>
    );
  },
});
