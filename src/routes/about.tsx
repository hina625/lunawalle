import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import modelImg from "@/assets/model.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · LunaWalle Beauty" },
      { name: "description", content: "The story of LunaWalle Beauty—formulated in Paris, finished in Provence, made for the way you glow." },
      { property: "og:title", content: "About — LunaWalle Beauty" },
      { property: "og:description", content: "Modern luxury beauty, hand-poured in Provence." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="A new era of luxury beauty." subtitle="Born in Paris. Bottled in Provence. Made for the way you glow." />
      <section className="mx-auto max-w-7xl px-6 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-luxe">
            <img src={modelImg} loading="lazy" alt="LunaWalle muse" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl sm:text-4xl">The atelier behind every drop.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            LunaWalle was founded in 2018 by a small team of cosmetic chemists and creative directors with a shared belief: that beauty should feel as considered as it looks. Every formula begins in our Paris lab, is tested by independent dermatologists, and is finished by hand in our Provence atelier.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We believe in clean science, slow rituals, and the quiet luxury of a daily ritual done well.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 grid gap-6 md:grid-cols-3">
        {[["2018", "Founded in Paris"], ["28+", "Beauty awards"], ["60+", "Countries served"]].map(([n, l]) => (
          <Reveal key={l}>
            <div className="rounded-3xl glass p-8 text-center">
              <p className="font-display text-5xl text-gradient-gold">{n}</p>
              <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{l}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal><h2 className="font-display text-3xl sm:text-4xl text-center">Our values</h2></Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["Clean science", "Every formula passes 200+ purity, performance and safety checks."],
            ["Conscious luxury", "Refillable glass, recycled materials and small-batch production."],
            ["Inclusive beauty", "Shades, formulas and rituals designed for every kind of glow."],
          ].map(([t, d]) => (
            <Reveal key={t}>
              <div className="rounded-3xl glass p-8 hover-lift h-full">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-luxe">
          <img src={heroImg} alt="" loading="lazy" className="h-[420px] w-full object-cover" />
          <div className="absolute inset-0 grid place-items-center bg-foreground/30">
            <p className="font-display text-3xl sm:text-5xl text-background text-center px-6 max-w-3xl">"Luxury is the smallest detail, done with the greatest care."</p>
          </div>
        </div>
      </section>
    </>
  );
}
