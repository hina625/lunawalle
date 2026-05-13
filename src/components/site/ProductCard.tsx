import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
      className="group relative"
    >
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block hover-lift rounded-3xl overflow-hidden bg-card"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-gradient-luxe">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-[11px] tracking-widest uppercase">
              {product.badge}
            </span>
          )}
          <button
            aria-label="Add to wishlist"
            onClick={(e) => e.preventDefault()}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full glass hover:bg-accent transition"
          >
            <Heart className="h-4 w-4" />
          </button>
          <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <button
              onClick={(e) => e.preventDefault()}
              className="pointer-events-auto w-full rounded-full bg-primary text-primary-foreground py-3 text-sm font-medium shadow-luxe"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="p-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {product.category}
          </p>
          <h3 className="mt-1 font-display text-xl">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.tagline}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-medium">${product.price}</span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-current text-gold" />
              {product.rating}
              <span className="opacity-60">({product.reviews})</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
