import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Leaf, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/menu";
import { site } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Nisha Restaurant, Rawalpindi Since 1998" },
      {
        name: "description",
        content:
          "From one clay tandoor on Peshawar Road in 1998 to a family restaurant serving Punjabi tarka, nihari and coal-grilled kababs across Rawalpindi and Islamabad.",
      },
      { property: "og:title", content: "Our Story | Nisha Restaurant, Rawalpindi Since 1998" },
      {
        property: "og:description",
        content:
          "Three generations, one kitchen: how Nisha Restaurant grew from a roadside tandoor into a Rawalpindi family favourite.",
      },
      { property: "og:image", content: images.hall },
      { name: "twitter:image", content: images.hall },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  {
    year: "1998",
    title: "One tandoor on Peshawar Road",
    body: "Nisha Bibi starts cooking for truck drivers heading up the GT Road — naan, karahi, and a kettle of doodh patti that never came off the fire.",
  },
  {
    year: "2004",
    title: "The copper karahi years",
    body: "The family takes over the plot next door, adds twelve tables and the open coal grill. The nihari recipe from Gujrat becomes the house special.",
  },
  {
    year: "2011",
    title: "The family hall opens",
    body: "A separate curtained hall is built for families, with a small courtyard where children can run between courses.",
  },
  {
    year: "2018",
    title: "Delivery across the twin cities",
    body: "We start packing karahi and tandoor breads for Rawalpindi and Islamabad — the same food, hot, at your door in under an hour.",
  },
  {
    year: "Today",
    title: "Third generation, same masala",
    body: "Nisha Bibi's grandchildren run the kitchen. The masalas are still ground each morning, and the saag still gets white butter before it leaves.",
  },
];

const values = [
  {
    icon: Flame,
    title: "Cooked to order",
    body: "Karahi and handi start when you order — never pre-cooked, never reheated. It takes 25 minutes and that's the point.",
  },
  {
    icon: Leaf,
    title: "Fresh from the mandi",
    body: "Meat is bought each morning from the Rawalpindi mandi, vegetables daily, and nothing sits in a freezer overnight.",
  },
  {
    icon: UtensilsCrossed,
    title: "Masala ground in-house",
    body: "Whole spices are roasted and ground in our own kitchen every morning. No packet masala, no shortcuts.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <img
          src={images.hall}
          alt="The family dining hall at Nisha Restaurant"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/75 to-ink/40" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Our story</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold text-cream md:text-5xl">
            Three generations, one kitchen on Peshawar Road
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg">
            Nisha Restaurant began in {site.since} with a single clay tandoor and a copper karahi.
            The dining hall has grown, the grill has grown, but the recipes and the way we cook them
            have not changed at all.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Nisha Bibi came to Rawalpindi from a village near Gujrat with two things: her mother's
              spice box and a recipe for nihari that her family had cooked on winter nights for
              decades. She set up her tandoor where the trucks slowed down on the climb towards
              Golra Morr, and word travelled faster than the traffic.
            </p>
            <p>
              Her sons added the coal grill and the karahi counter. Her grandchildren now run the
              pass, still tasting every karahi before it leaves the kitchen. What has stayed
              constant is the discipline: meat bought fresh each morning, masala ground in-house,
              and nothing fried ahead of time.
            </p>
            <p>
              Today the restaurant seats around 120 across the main hall, the curtained family hall
              and the winter rooftop. On Fridays the family hall fills with three-generation tables,
              and on Sundays the kids corner is the loudest part of the building.
            </p>
          </div>

          <div className="grid gap-4">
            <img
              src={images.karahi}
              alt="Chicken karahi cooking in a black iron pan"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
            />
            <div className="grid grid-cols-2 gap-4">
              <img
                src={images.naan}
                alt="Naan being pulled from the clay tandoor"
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-border object-cover"
              />
              <img
                src={images.saag}
                alt="Saag with makki di roti on a clay plate"
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-border object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            How we cook
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            Three rules we don't break
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-xl border border-border bg-background p-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-accent/25 text-primary">
                  <value.icon className="size-4" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Milestones</p>
        <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
          From tandoor to family hall
        </h2>
        <ol className="mt-8 space-y-6 border-l border-border pl-6">
          {timeline.map((entry) => (
            <li key={entry.year} className="relative">
              <span className="absolute -left-[31px] top-1.5 size-2.5 rounded-full border-2 border-background bg-primary" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {entry.year}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">{entry.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{entry.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-muted/60 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">Come sit with us</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Open daily from 12:00 PM to 12:00 AM. Walk in for lunch, or book the family hall for
              Friday dinner.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/menu">
                See the menu <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/reservations">Reserve a table</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
