import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories · LunaWalle Beauty" },
      { name: "description", content: "Explore LunaWalle Beauty categories—skincare, makeup, hair, lip, tools and more." },
      { property: "og:title", content: "Categories — LunaWalle" },
      { property: "og:description", content: "The full edit by category." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <>
      <PageHeader eyebrow="Explore" title="Beauty by Category" subtitle="A curated edit across every step of your daily ritual." />
      <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => {
          const img = products[i % products.length].image;
          return (
            <Reveal key={c.name} delay={i * 0.04}>
              <Link to="/shop" className="group block rounded-3xl overflow-hidden hover-lift bg-card shadow-soft">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-2xl">{c.name}</h3>
                    <p className="text-sm text-muted-foreground">{c.count} products · {c.blurb}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </>
  );
}
