import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/skincare", label: "Skincare" },
  { to: "/makeup", label: "Makeup" },
  { to: "/best-sellers", label: "Best Sellers" },
  { to: "/new-arrivals", label: "New" },
  { to: "/blog", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "glass flex items-center justify-between rounded-full px-4 sm:px-6 py-3 shadow-soft transition-all",
          )}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-primary-foreground shadow-glow">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-xl tracking-wide">
              LunaWalle
              <span className="text-gradient-gold"> Beauty</span>
            </span>
          </Link>

          <ul className="hidden xl:flex items-center gap-7 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="story-link text-foreground/80 hover:text-foreground transition"
                  activeProps={{ className: "text-foreground font-medium" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full hover:bg-accent/50 transition"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="grid h-10 w-10 place-items-center rounded-full hover:bg-accent/50 transition"
            >
              <Heart className="h-4 w-4" />
            </Link>
            <Link
              to="/cart"
              aria-label="Cart"
              className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-accent/50 transition"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-gradient-gold text-[10px] font-medium text-primary-foreground">
                2
              </span>
            </Link>
            <button
              aria-label="Menu"
              className="xl:hidden grid h-10 w-10 place-items-center rounded-full hover:bg-accent/50 transition"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="xl:hidden mt-2 glass rounded-3xl p-4 shadow-soft animate-fade-in">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm hover:bg-accent/40"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
