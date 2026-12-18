import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Flame, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CartBar } from "@/components/cart-bar";
import { MenuBook } from "@/components/menu-book";
import { site } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | Nisha Restaurant — BBQ, Karahi & Nihari" },
      {
        name: "description",
        content:
          "Full menu of Nisha Restaurant: chicken and mutton karahi, seekh kabab, malai boti, nihari, haleem, saag, biryani, tandoor breads, desserts and lassi. Prices in PKR.",
      },
      { property: "og:title", content: "Menu | Nisha Restaurant — BBQ, Karahi & Nihari" },
      {
        property: "og:description",
        content:
          "BBQ & grill, karahi & handi, traditional Punjabi, rice, breads, desserts and drinks — all prices in PKR.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div>
      <section className="border-b border-border bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">The menu</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold md:text-5xl">
            Cooked to order, off the coal and the tandoor
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Everything below is made fresh in our Rawalpindi kitchen. Karahi takes 25–30 minutes
            because we start it when you order — that's the point. All prices in PKR and inclusive
            of taxes.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link to="/order">
                Order online <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={site.phoneHref}>
                <Phone className="size-4" /> Call to order
              </a>
            </Button>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Flame className="size-3.5 text-primary" /> spicy ·{" "}
              <span className="font-semibold text-leaf">leaf</span> vegetarian
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 md:pt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            <BookOpen className="size-4" /> Turn the pages
          </p>
          <p className="text-xs text-muted-foreground">
            One spread per course · drag a page corner, swipe, or use ← →
          </p>
        </div>

        <MenuBook />

        <section className="mt-14 rounded-xl border border-border bg-card p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold">A note from the kitchen</h2>
          <div className="mt-3 grid gap-4 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>
              Karahi and handi are cooked to order and take 25–30 minutes. Nihari, haleem and paya
              are ready from 12:00 PM until they run out — usually by 10:00 PM on weekends.
            </p>
            <p>
              All meat is halal and bought fresh each morning. Tell us if you want a dish mild,
              medium or full Punjabi heat, and we'll cook it that way. Allergy concerns? Call us
              before ordering.
            </p>
          </div>
        </section>
      </div>

      <CartBar />
    </div>
  );
}
