import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/60 bg-gradient-luxe">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-xl">LunaWalle</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Modern luxury skincare and cosmetics, formulated in Paris, finished in Provence.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid h-10 w-10 place-items-center rounded-full glass hover-lift"
              >
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          {
            title: "Shop",
            links: [
              ["Best Sellers", "/best-sellers"],
              ["New Arrivals", "/new-arrivals"],
              ["Skincare", "/skincare"],
              ["Makeup", "/makeup"],
            ],
          },
          {
            title: "About",
            links: [
              ["Our Story", "/about"],
              ["Journal", "/blog"],
              ["Reviews", "/reviews"],
              ["FAQ", "/faq"],
            ],
          },
          {
            title: "Care",
            links: [
              ["Contact", "/contact"],
              ["Shipping", "/faq"],
              ["Returns", "/faq"],
              ["Wishlist", "/wishlist"],
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-lg mb-4">{col.title}</h4>
            <ul className="space-y-2 text-sm">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="story-link text-muted-foreground hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 LunaWalle Beauty. Crafted with care.</p>
          <p>Cruelty-free · Vegan · Dermatologist-tested</p>
        </div>
      </div>
    </footer>
  );
}
