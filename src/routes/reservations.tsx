import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, Clock, Phone, Users } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Table Reservations | Nisha Restaurant Rawalpindi" },
      {
        name: "description",
        content:
          "Reserve a table or the family hall at Nisha Restaurant, Rawalpindi. Open daily 12:00 PM – 12:00 AM with Friday and Sunday family dining.",
      },
      { property: "og:title", content: "Table Reservations | Nisha Restaurant Rawalpindi" },
      {
        property: "og:description",
        content:
          "Book a table for 2 or the curtained family hall for up to 40 guests. Confirmation by phone or WhatsApp.",
      },
    ],
  }),
  component: ReservationsPage,
});

type Form = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
};

const slots = [
  "12:30 PM",
  "1:30 PM",
  "2:30 PM",
  "4:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
  "11:00 PM",
];

const seatingOptions = [
  { value: "main-hall", label: "Main hall" },
  { value: "family-hall", label: "Family hall (curtained)" },
  { value: "grill-side", label: "Grill-side seating" },
  { value: "rooftop", label: "Rooftop (winter only)" },
];

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

const emptyForm: Form = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: "4",
  seating: "main-hall",
  notes: "",
};

function ReservationsPage() {
  const [form, setForm] = useState<Form>({ ...emptyForm, date: todayISO() });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [confirmed, setConfirmed] = useState<Form | null>(null);

  function update<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function submit() {
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    const digits = form.phone.replace(/[^\d+]/g, "");
    if (!/^(?:\+92|92|0)?3\d{9}$/.test(digits))
      next.phone = "Enter a valid mobile number, e.g. 0300 1234567.";
    if (!form.date) next.date = "Choose a date.";
    else if (form.date < todayISO()) next.date = "Pick today or a future date.";
    if (!form.time) next.time = "Choose a time slot.";
    const guests = Number(form.guests);
    if (!Number.isFinite(guests) || guests < 1 || guests > 40)
      next.guests = "We seat 1–40 guests per booking.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setConfirmed(form);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (confirmed) {
    const seating =
      seatingOptions.find((option) => option.value === confirmed.seating)?.label ?? "Main hall";
    const waText = encodeURIComponent(
      `Assalam-o-alaikum Nisha Restaurant! Table request: ${confirmed.name}, ${confirmed.guests} guests on ${confirmed.date} at ${confirmed.time} (${seating}). Phone ${confirmed.phone}.`,
    );

    return (
      <div className="mx-auto max-w-3xl px-6 py-14">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
          <span className="flex size-12 items-center justify-center rounded-full bg-leaf/15 text-leaf">
            <CheckCircle2 className="size-6" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
            Table request received
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Shukriya, {confirmed.name}. Our host will call {confirmed.phone} within 30 minutes to
            confirm your table. Requests are held for 15 minutes past the booked time.
          </p>

          <dl className="mt-6 grid gap-4 rounded-xl bg-muted p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Date & time</dt>
              <dd className="mt-1 font-semibold">
                {confirmed.date} · {confirmed.time}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Guests</dt>
              <dd className="mt-1 font-semibold">{confirmed.guests} people</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Seating</dt>
              <dd className="mt-1 font-semibold">{seating}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Location</dt>
              <dd className="mt-1 font-semibold">
                {site.address.line1}, {site.address.line2}
              </dd>
            </div>
          </dl>

          {confirmed.notes && (
            <p className="mt-4 rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Your note: </span>
              {confirmed.notes}
            </p>
          )}

          <p className="mt-4 rounded-lg border border-border bg-background p-3 text-xs text-muted-foreground">
            This is a demo booking form — no table is actually held until our host calls you.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={`${site.whatsappHref}?text=${waText}`} target="_blank" rel="noreferrer">
                Confirm on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={site.phoneHref}>
                <Phone className="size-4" /> Call the restaurant
              </a>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/menu">Browse the menu</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-border bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Reservations
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold md:text-5xl">
            Save a table, or the whole family hall
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            We hold tables for 2 to 40 guests. Friday evenings and Sunday lunches are our busiest —
            book a day ahead for the curtained family hall.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <form
          className="rounded-xl border border-border bg-card p-5 shadow-sm md:p-7"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <h2 className="font-display text-2xl font-semibold">Book a table</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill this in and our host will call to confirm.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="res-name">Name</Label>
              <Input
                id="res-name"
                className="mt-1"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Full name"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="res-phone">Mobile number</Label>
              <Input
                id="res-phone"
                className="mt-1"
                inputMode="tel"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="0300 1234567"
              />
              {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
            </div>

            <div>
              <Label htmlFor="res-date">Date</Label>
              <Input
                id="res-date"
                type="date"
                min={todayISO()}
                className="mt-1"
                value={form.date}
                onChange={(event) => update("date", event.target.value)}
              />
              {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
            </div>

            <div>
              <Label htmlFor="res-guests">Guests</Label>
              <Input
                id="res-guests"
                type="number"
                min={1}
                max={40}
                className="mt-1"
                value={form.guests}
                onChange={(event) => update("guests", event.target.value)}
              />
              {errors.guests && <p className="mt-1 text-xs text-destructive">{errors.guests}</p>}
            </div>

            <div className="sm:col-span-2">
              <Label>Time slot</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => update("time", slot)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      form.time === slot
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && <p className="mt-1 text-xs text-destructive">{errors.time}</p>}
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="res-seating">Seating preference</Label>
              <select
                id="res-seating"
                value={form.seating}
                onChange={(event) => update("seating", event.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {seatingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="res-notes">Notes</Label>
              <Textarea
                id="res-notes"
                className="mt-1"
                rows={3}
                value={form.notes}
                onChange={(event) => update("notes", event.target.value)}
                placeholder="Birthday, high chair needed, mild food for kids, corner table…"
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
            Request table
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Prefer to talk? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-primary hover:underline">
              {site.phone}
            </a>{" "}
            or WhatsApp{" "}
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              {site.whatsapp}
            </a>
            .
          </p>
        </form>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Clock className="size-4 text-primary" /> Opening hours
            </h3>
            <ul className="mt-3 divide-y divide-border text-sm">
              {site.hours.map((row) => (
                <li key={row.days} className="py-2">
                  <span className="block font-medium text-foreground">{row.days}</span>
                  <span className="text-muted-foreground">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Users className="size-4 text-primary" /> Good to know
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li>Tables are held 15 minutes past the booked time.</li>
              <li>Family hall seats 6–40 guests; a minimum of 6 applies on weekends.</li>
              <li>Friday and Sunday family dining — kids corner open on Sundays.</li>
              <li>Large groups (20+) please call so we can set the hall up properly.</li>
              <li>Free parking behind the building, valet on Friday evenings.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-primary/25 bg-accent/15 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <CalendarDays className="size-4 text-primary" /> Planning an event?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Mehndi, aqeeqa, birthdays and office dinners — the family hall can be booked whole
              with a set menu. Call us and we'll build the menu with you.
            </p>
            <Button asChild variant="outline" className="mt-3 w-full">
              <a href={site.phoneHref}>Call {site.phone}</a>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
