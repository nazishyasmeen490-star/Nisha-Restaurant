import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/cart-sheet";
import { useCart } from "@/components/cart-provider";
import { site } from "@/lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/order", label: "Order Online" },
  { to: "/reservations", label: "Reservations" },
  { to: "/about", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-secondary text-secondary-foreground md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
          <p className="text-secondary-foreground/80">
            {site.hoursSummary} · Family hall &amp; home delivery
          </p>
          <div className="flex items-center gap-4">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="text-secondary-foreground/80 transition-colors hover:text-accent"
            >
              WhatsApp {site.whatsapp}
            </a>
            <span className="text-secondary-foreground/30">|</span>
            <a
              href={site.phoneHref}
              className="font-semibold text-accent transition-opacity hover:opacity-80"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link
            to="/"
            className="group flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-primary/30 bg-primary font-display text-xl font-semibold text-primary-foreground shadow-sm transition-transform group-hover:-rotate-3">
              N
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold tracking-tight text-foreground md:text-xl">
                Nisha Restaurant
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Rawalpindi · Since {site.since}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                activeProps={{ className: "bg-muted text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${count} items`}
              className="relative flex size-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <ShoppingBag className="size-4" />
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </button>

            <Button asChild className="hidden sm:inline-flex">
              <a href={site.phoneHref}>
                <Phone className="size-4" /> Call to order
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              className="flex size-10 items-center justify-center rounded-md border border-border bg-card text-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-card lg:hidden">
            <nav className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground"
                  activeProps={{ className: "bg-muted text-primary" }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button asChild variant="outline">
                  <a href={site.phoneHref}>
                    <Phone className="size-4" /> Call
                  </a>
                </Button>
                <Button asChild>
                  <Link to="/reservations" onClick={() => setMobileOpen(false)}>
                    Book a table
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}
