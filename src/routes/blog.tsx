import { createFileRoute } from '@tanstack/react-router'
import { blogPosts as staticBlogPosts, products as staticProducts } from "@/lib/data";
import { productApi, contentApi } from "@/lib/api";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  loader: async () => {
    try {
      const [blogPosts, products] = await Promise.all([
        contentApi.getBlogPosts(),
        productApi.getProducts(),
      ]);
      return { blogPosts, products };
    } catch (error) {
      console.error("Failed to fetch blog data, using fallback", error);
      return { blogPosts: staticBlogPosts, products: staticProducts };
    }
  },
  component: BlogPage,
});

function BlogPage() {
  const { blogPosts, products } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="The Journal" title="Beauty Essays" subtitle="Rituals, ingredients and quiet luxury, from our editors to you." />
      <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-8 md:grid-cols-3">
        {blogPosts.map((p: any, i: number) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <article className="group rounded-3xl overflow-hidden bg-card hover-lift">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={products[i % products.length]?.image} loading="lazy" alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.category} · {p.date}</p>
                <h2 className="mt-3 font-display text-2xl">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm story-link">Read essay <ArrowRight className="h-4 w-4" /></span>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
