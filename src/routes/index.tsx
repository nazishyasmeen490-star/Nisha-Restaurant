import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Flame,
  Leaf,
  MapPin,
  Phone,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu-item-card";
import { Reveal } from "@/components/reveal";
import { SunsetSky } from "@/components/sunset-sky";
import { categories, findItem, images, signatureDishes } from "@/lib/menu";
import { formatPKR, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nisha Restaurant | Punjabi BBQ & Karahi, Rawalpindi" },
      {
        name: "description",
        content:
          "Coal-grilled kababs, karahi cooked to order, nihari and fresh tandoor breads at Nisha Restaurant, Rawalpindi. Dine-in, takeaway, delivery and family hall.",
      },
      { property: "og:title", content: "Nisha Restaurant | Punjabi BBQ & Karahi, Rawalpindi" },
      {
        property: "og:description",
        content:
          "Punjabi tarka, coal fire and karahi cooked to order. Open daily 12:00 PM – 12:00 AM on Peshawar Road, Rawalpindi.",
      },
      { property: "og:image", content: images.hero },
      { name: "twitter:image", content: images.hero },
    ],
  }),
  component: Home,
});

const highlights = [
  { icon: Clock, title: "Open daily", detail: "12:00 PM – 12:00 AM, kitchen last order 11:30 PM" },
  {
    icon: Truck,
    title: "Home delivery",
    detail: `Free above ${formatPKR(site.delivery.freeAbove)} in RWP & ISB`,
  },
  { icon: Users, title: "Family hall", detail: "Curtained hall for 6–40 guests" },
  { icon: Leaf, title: "Halal kitchen", detail: "Fresh meat daily, no frozen stock" },
];

const services = [
  {
    icon: UtensilsCrossed,
    title: "Dine-in",
    detail: "Air-conditioned main hall, charpai corner seating and a view of the open grill.",
  },
  {
    icon: Users,
    title: "Family hall",
    detail: "Separate curtained hall for families. Friday and Sunday fill up fast — book ahead.",
  },
  {
    icon: Flame,
    title: "Takeaway",
    detail: "Karahi and tandoor breads packed hot, ready in 20–25 minutes.",
  },
  {
    icon: Truck,
    title: "Home delivery",
    detail: "Rawalpindi and Islamabad, 35–50 minutes depending on the area.",
  },
];

function Home() {
  return (
    <div className="isolate">
      <SunsetSky />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-12 md:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                <span>Rawalpindi · Islamabad</span>
                <span className="text-primary/40">/</span>
                <span>Since {site.since}</span>
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.04] font-semibold text-foreground sm:text-5xl md:text-6xl">
                Punjabi tarka, coal fire and karahi cooked to order.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Charred kababs off the open grill, nihari that simmers overnight, and saag with
                makki di roti — served in a warm wood-and-terracotta hall on Peshawar Road.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 px-6 text-base">
                  <Link to="/menu">
                    Explore the menu <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-primary/30 bg-card/70 px-6 text-base backdrop-blur hover:bg-card"
                >
                  <Link to="/reservations">Reserve a table</Link>
                </Button>
                <a
                  href={site.phoneHref}
                  className="inline-flex basis-full items-center gap-2 px-2 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline sm:basis-auto"
                >
                  <Phone className="size-4" /> {site.phone}
                </a>
              </div>

              <dl className="mt-9 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/60 sm:grid-cols-3">
                {[
                  { label: "Opening hours", value: "12:00 PM – 12:00 AM daily" },
                  { label: "Delivery", value: `Free above ${formatPKR(site.delivery.freeAbove)}` },
                  { label: "Family hall", value: "Friday & Sunday family dining" },
                ].map((row) => (
                  <div key={row.label} className="bg-card/80 px-5 py-4 backdrop-blur-sm">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-7 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                <span className="h-6 w-px bg-linear-to-b from-primary/70 to-transparent" />
                Scroll — the sky turns with the evening
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="arch-top overflow-hidden border-4 border-secondary/70 shadow-2xl">
                <img
                  src={images.hero}
                  alt="Warm rustic dining hall at Nisha Restaurant with brass lanterns and wooden tables"
                  className="h-[300px] w-full object-cover sm:h-[420px]"
                />
              </div>
              <div className="absolute -bottom-5 left-4 rounded-xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Open daily
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">12:00 PM – 12:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Highlights ───────────────────────────────────── */}
      <section className="border-y border-border/60 bg-card/75 backdrop-blur-sm">
        <Reveal className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                <item.icon className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── Categories ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                What we cook
              </p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold md:text-4xl">
                Seven kitchens under one roof
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              See the full menu <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to="/menu"
              hash={category.id}
              className={`group relative isolate overflow-hidden rounded-xl border border-border ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <img
                src={category.image}
                alt={category.label}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  index === 0 ? "h-56 sm:h-64" : "h-48"
                }`}
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-cream">
                    {category.label}
                  </h3>
                  <span className="text-sm text-accent" lang="ur" dir="rtl">
                    {category.urdu}
                  </span>
                </div>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-cream/75">
                  {category.blurb}
                </p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ── Signature dishes ─────────────────────────────── */}
      <section className="bg-muted/55 py-16 backdrop-blur-sm md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Straight from the fire
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
                What Rawalpindi orders most
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/order">
                Order online <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>

          <Reveal delay={80} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {signatureDishes.map((id) => {
              const item = findItem(id);
              return item ? <MenuItemCard key={id} item={item} /> : null;
            })}
          </Reveal>
        </div>
      </section>

      {/* ── Story teaser ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <img
              src={images.hall}
              alt="Family dining hall with long wooden table and brass plates"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-border object-cover shadow-sm"
            />
            <div className="absolute -bottom-5 -right-3 hidden rounded-xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
              <p className="font-display text-2xl font-semibold text-primary">
                {new Date().getFullYear() - site.since}+
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Years on Peshawar Road
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              Started as one tandoor and a copper karahi
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80">
              In {site.since} Nisha Bibi set up a single clay tandoor on Peshawar Road and cooked
              for the truck drivers heading north. The recipes never changed — the masala is still
              ground in-house, the nihari still goes on the fire at midnight, and the saag still
              gets a knob of white butter before it leaves the kitchen.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                "Masalas ground fresh every morning in the kitchen",
                "Meat bought daily from the Rawalpindi mandi — never frozen",
                "Family recipes from Gujrat and Lahore, unchanged since 1998",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {line}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-7">
              <Link to="/about">
                Read the full story <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="border-y border-border/60 bg-card/85 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              How we serve you
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              Dine-in, takeaway, delivery or the family hall
            </h2>
          </Reveal>
          <Reveal delay={80} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-border bg-background/80 p-5 transition-colors hover:border-primary/30"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-accent/25 text-primary">
                  <service.icon className="size-4" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{service.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {service.detail}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Hours + map ──────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <Reveal className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-xl border border-border bg-card/90 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              Opening hours
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold">We're open late, daily</h2>
            <ul className="mt-5 divide-y divide-border text-sm">
              {site.hours.map((row) => (
                <li key={row.days} className="flex flex-col gap-0.5 py-3">
                  <span className="font-medium text-foreground">{row.days}</span>
                  <span className="text-muted-foreground">{row.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-3 rounded-lg bg-muted p-4 text-sm">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-muted-foreground">
                {site.address.line1}, {site.address.line2}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-card/90">
            <iframe
              title="Nisha Restaurant location map"
              src={site.mapEmbed}
              loading="lazy"
              className="h-[320px] w-full border-0 lg:h-[420px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
              <p className="text-sm text-muted-foreground">
                5 minutes from Golra Morr, parking at the back.
              </p>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Get directions
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── CTA band ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-2xl bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-16">
            <div className="texture-dots absolute inset-0 opacity-20" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold md:text-4xl">
                  Book the family hall for Friday dinner
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80 md:text-base">
                  Tables for 6 to 40 guests, curtained seating, and a kids corner on Sundays.
                  Reserve online in under a minute or send us a WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="h-12 px-6">
                  <Link to="/reservations">Reserve a table</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-primary-foreground/40 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
