import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Leaf, Award, Heart, Star } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import modelImg from "@/assets/model.jpg";
import { products as staticProducts, categories as staticCategories, testimonials as staticTestimonials } from "@/lib/data";
import { productApi, categoryApi, contentApi } from "@/lib/api";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const [products, categories, testimonials] = await Promise.all([
        productApi.getProducts(),
        categoryApi.getCategories(),
        contentApi.getTestimonials(),
      ]);
      return { products, categories, testimonials };
    } catch (error) {
      console.error("Failed to fetch data from backend, falling back to static data", error);
      return { 
        products: staticProducts, 
        categories: staticCategories, 
        testimonials: staticTestimonials 
      };
    }
  },
  head: () => ({
    meta: [
      { title: "LunaWalle Beauty — Luxury Skincare & Cosmetics" },
      {
        name: "description",
        content:
          "Discover LunaWalle Beauty: luxury skincare, makeup and beauty rituals crafted in Paris and Provence.",
      },
      { property: "og:title", content: "LunaWalle Beauty" },
      { property: "og:description", content: "Modern luxury beauty, crafted in Paris and Provence." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { products, categories, testimonials } = Route.useLoaderData() as { products: any[], categories: any[], testimonials: any[] };
  return (
    <>
      <Hero />
      <Marquee />
      <Featured products={products} />
      <CategoriesGrid categories={categories} />
      <BestSellers products={products} />
      <BrandStory />
      <Benefits />
      <BeforeAfter />
      <TestimonialsSlider testimonials={testimonials} />
      <InstagramGrid products={products} />
      <Newsletter />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-gradient-rose opacity-50 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-gradient-gold opacity-30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.3em]"
          >
            <Sparkles className="h-3 w-3 text-gold" />
            New · Spring Edit 2026
          </motion.div>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
            <RevealText text="Beauty," delay={0.1} />
            <RevealText text="Bottled in" delay={0.25} />
            <span className="text-gradient-gold italic">
              <RevealText text="Light." delay={0.4} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 max-w-md text-lg text-muted-foreground"
          >
            Modern luxury skincare and cosmetics—crafted in Paris, finished in Provence, made for
            the way you glow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground shadow-luxe hover:opacity-95 transition"
            >
              Shop the Edit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-sm font-medium hover-lift"
            >
              Our Story
            </Link>
          </motion.div>

          <Counters />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-rose blur-2xl opacity-60" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-luxe">
            <img
              src={heroImg}
              alt="LunaWalle luxury serum"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-12 glass rounded-2xl p-4 shadow-soft hidden sm:block"
          >
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Award</p>
            <p className="font-display text-lg">Best Serum 2026</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 bottom-10 glass rounded-2xl p-4 shadow-soft hidden sm:flex items-center gap-3"
          >
            <Star className="h-4 w-4 text-gold fill-current" />
            <div>
              <p className="font-medium">4.9 / 5</p>
              <p className="text-xs text-muted-foreground">12,400 reviews</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}

function Counters() {
  const items = [
    { v: 250, suffix: "k+", label: "Happy customers" },
    { v: 60, suffix: "+", label: "Countries" },
    { v: 40, suffix: "+", label: "Beauty awards" },
  ];
  return (
    <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
      {items.map((it) => (
        <Counter key={it.label} {...it} />
      ))}
    </div>
  );
}

function Counter({ v, suffix, label }: { v: number; suffix: string; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(v * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [v]);
  return (
    <div>
      <p className="font-display text-3xl">
        {n}
        {suffix}
      </p>
      <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function Marquee() {
  const items = ["Vogue", "Elle", "Harper's Bazaar", "Allure", "Cosmopolitan", "Marie Claire"];
  return (
    <div className="border-y border-border/60 py-6 overflow-hidden">
      <div className="flex gap-16 whitespace-nowrap animate-[marquee_30s_linear_infinite]">
        {[...items, ...items, ...items].map((i, idx) => (
          <span
            key={idx}
            className="font-display text-2xl tracking-widest text-muted-foreground/60"
          >
            {i}
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }`}</style>
    </div>
  );
}

function Featured({ products }: { products: any[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">The Edit</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Featured Beauty</h2>
        </div>
        <Link to="/shop" className="story-link text-sm">
          View all products →
        </Link>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function CategoriesGrid({ categories }: { categories: any[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Explore</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Beauty Categories</h2>
        <p className="mt-4 text-muted-foreground">
          A curated edit across every step of your beauty ritual.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <Link
              to="/categories"
              className="group block rounded-3xl glass p-8 hover-lift relative overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-gradient-gold opacity-20 blur-2xl group-hover:opacity-40 transition"
              />
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {c.count} products
              </p>
              <h3 className="mt-3 font-display text-2xl">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
              <ArrowRight className="mt-6 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BestSellers({ products }: { products: any[] }) {
  return (
    <section className="bg-gradient-luxe py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Loved by all
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Best Sellers</h2>
          </div>
          <Link to="/best-sellers" className="story-link text-sm">
            See the favorites →
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(2, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
      <Reveal>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-luxe">
            <img src={modelImg} alt="LunaWalle muse" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-5 max-w-[220px] shadow-soft hidden sm:block">
            <p className="font-display text-lg">Hand-poured in Provence</p>
            <p className="text-xs text-muted-foreground mt-1">
              Small-batch atelier, since 2018.
            </p>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Our Story</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">A new era of luxury beauty.</h2>
        <p className="mt-6 text-lg text-muted-foreground">
          LunaWalle was born from a quiet obsession: to formulate clean, high-performance beauty
          that feels as considered as it looks. From the first drop to the final ribbon, every
          detail is intentional.
        </p>
        <ul className="mt-8 space-y-4">
          {[
            ["Clean, conscious formulas", "Free from parabens, sulfates and phthalates."],
            ["Cruelty-free, always", "Certified by Leaping Bunny."],
            ["Crafted in small batches", "Bottled in our Provence atelier."],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-gold text-primary-foreground">
                <Leaf className="h-4 w-4" />
              </span>
              <div>
                <p className="font-medium">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: Sparkles, t: "Award-winning", d: "Recognized by Vogue, Elle and Allure." },
    { icon: Leaf, t: "Clean beauty", d: "Vegan, cruelty-free and dermatologist-tested." },
    { icon: Award, t: "Crafted in Paris", d: "Formulated by master cosmetic chemists." },
    { icon: Heart, t: "Loved worldwide", d: "Shipped to 60+ countries with care." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.05}>
            <div className="rounded-3xl glass p-6 h-full hover-lift">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold text-primary-foreground shadow-glow">
                <it.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl">{it.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BeforeAfter() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Real results</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Before · After</h2>
        <p className="mt-4 text-muted-foreground">
          Visible radiance in 28 days, in independent clinical trials.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mt-12 grid gap-6 md:grid-cols-2">
        {["Day 0", "Day 28"].map((label, i) => (
          <div key={label} className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-soft">
            <img
              src={modelImg}
              alt={label}
              loading="lazy"
              className={`h-full w-full object-cover ${i === 0 ? "grayscale contrast-90" : ""}`}
            />
            <span className="absolute left-4 top-4 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-widest">
              {label}
            </span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function TestimonialsSlider({ testimonials }: { testimonials: any[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (testimonials.length === 0) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [testimonials]);
  return (
    <section className="bg-gradient-luxe py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Loved by editors</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">In Their Words</h2>
        <div className="relative mt-12 min-h-[220px]">
          {testimonials.map((t, idx) => (
            <motion.figure
              key={idx}
              initial={false}
              animate={{ opacity: idx === i ? 1 : 0, y: idx === i ? 0 : 20 }}
              transition={{ duration: 0.7 }}
              className={`absolute inset-0 ${idx === i ? "" : "pointer-events-none"}`}
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-2xl sm:text-3xl leading-snug">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{t.name}</span> · {t.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-8 bg-foreground" : "w-2 bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramGrid({ products }: { products: any[] }) {
  const imgs = products.slice(0, 6);
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">@lunawalle</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Follow the Glow</h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {imgs.map((p, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <a
              href="#"
              className="group block aspect-square overflow-hidden rounded-2xl relative"
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-rose p-10 sm:p-16 shadow-luxe">
        <div
          aria-hidden
          className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-gold opacity-40 blur-3xl"
        />
        <div className="relative max-w-xl">
          <p className="text-xs uppercase tracking-[0.4em]">The List</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Join the LunaWalle inner circle.
          </h2>
          <p className="mt-4 text-foreground/80">
            Early access, editor edits and a welcome gift on your first order.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 rounded-full bg-background/80 backdrop-blur px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-foreground/20"
            />
            <button className="rounded-full bg-primary text-primary-foreground px-6 py-4 text-sm font-medium hover:opacity-90 transition">
              {done ? "✓ Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
