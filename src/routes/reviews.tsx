import { createFileRoute } from "@tanstack/react-router";
import { testimonials } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews · LunaWalle Beauty" },
      { name: "description", content: "Read what editors and the LunaWalle community are saying." },
      { property: "og:title", content: "Reviews — LunaWalle" },
      { property: "og:description", content: "Editor and community reviews." },
    ],
  }),
  component: () => {
    const all = [...testimonials, ...testimonials, ...testimonials.slice(0, 2)];
    return (
      <>
        <PageHeader eyebrow="In their words" title="Reviews & Testimonials" subtitle="Loved by editors, makeup artists and the LunaWalle community." />
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {all.map((t, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <figure className="rounded-3xl glass p-8 hover-lift h-full">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current text-gold" />)}
                  </div>
                  <blockquote className="font-display text-xl leading-snug">"{t.quote}"</blockquote>
                  <figcaption className="mt-6 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{t.name}</span> · {t.role}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </>
    );
  },
});
