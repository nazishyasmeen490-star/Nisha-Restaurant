import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
  Users,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Opening Hours | Nisha Restaurant Rawalpindi" },
      {
        name: "description",
        content:
          "Visit Nisha Restaurant on Main Peshawar Road, Golra Morr, Rawalpindi. Call +92 51 555 1998, WhatsApp us, or check our daily 12:00 PM – 12:00 AM opening hours and map.",
      },
      { property: "og:title", content: "Contact & Opening Hours | Nisha Restaurant Rawalpindi" },
      {
        property: "og:description",
        content:
          "Address, phone, WhatsApp, opening hours and map for Nisha Restaurant, Rawalpindi — dine-in, takeaway, delivery and family hall.",
      },
    ],
  }),
  component: ContactPage,
});

const serviceIcons = [Users, Clock, Truck, MapPin];

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<"name" | "phone" | "message", string>>>({});
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = form.phone.replace(/[^\d+]/g, "");
    if (!/^(?:\+92|92|0)?3\d{9}$/.test(digits))
      next.phone = "Enter a valid mobile number, e.g. 0300 1234567.";
    if (form.message.trim().length < 5) next.message = "Tell us a little more.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  }

  return (
    <div>
      <section className="border-b border-border bg-muted/60">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Contact &amp; hours
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold md:text-5xl">
            Find us on Peshawar Road
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Five minutes from Golra Morr, with parking behind the building. Open every day from
            12:00 PM to 12:00 AM — the kitchen takes last orders at 11:30 PM.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={site.phoneHref}>
                <Phone className="size-4" /> {site.phone}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" /> WhatsApp {site.whatsapp}
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href={site.mapLink} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-xl font-semibold">Address</h2>
            <address className="mt-2 text-sm not-italic leading-relaxed text-muted-foreground">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              Pakistan
            </address>
            <a
              href={site.mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              <MapPin className="size-4" /> Open in Google Maps
            </a>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Clock className="size-4 text-primary" /> Opening hours
            </h2>
            <ul className="mt-3 divide-y divide-border text-sm">
              {site.hours.map((row) => (
                <li key={row.days} className="flex flex-col gap-0.5 py-2.5">
                  <span className="font-medium text-foreground">{row.days}</span>
                  <span className="text-muted-foreground">{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-lg bg-accent/20 px-3 py-2 text-xs text-accent-foreground">
              Friday &amp; Sunday family dining · Family hall available for 6–40 guests
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-xl font-semibold">Services</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {site.services.map((service, index) => {
                const Icon = serviceIcons[index] ?? CheckCircle2;
                return (
                  <li key={service.title} className="flex gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                      <Icon className="size-3.5" />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{service.title}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {service.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 text-sm">
            <h2 className="font-display text-xl font-semibold">Direct lines</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-primary" />
                <a href={site.phoneHref} className="hover:text-primary">
                  {site.phone}
                </a>
                <span className="text-xs">(orders &amp; reservations)</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="size-4 text-primary" />
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary"
                >
                  {site.whatsapp}
                </a>
                <span className="text-xs">(WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                <a href={`mailto:${site.email}`} className="hover:text-primary">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <iframe
              title="Map showing Nisha Restaurant on Peshawar Road, Rawalpindi"
              src={site.mapEmbed}
              loading="lazy"
              className="h-[300px] w-full border-0 md:h-[380px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border p-4 text-sm">
              <p className="text-muted-foreground">Main Peshawar Road, Golra Morr, Rawalpindi</p>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Directions
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 md:p-6">
            <h2 className="font-display text-xl font-semibold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Catering, large bookings or feedback — we read every message.
            </p>

            {sent ? (
              <div className="mt-4 rounded-lg border border-leaf/30 bg-leaf/10 p-4 text-sm text-foreground">
                <p className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="size-4 text-leaf" /> Message noted, shukriya!
                </p>
                <p className="mt-1 text-muted-foreground">
                  We'll call you back on {form.phone}. For anything urgent, please ring{" "}
                  <a href={site.phoneHref} className="font-semibold text-primary hover:underline">
                    {site.phone}
                  </a>
                  .
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Demo form — messages are not stored or delivered yet.
                </p>
              </div>
            ) : (
              <form className="mt-4 space-y-3" onSubmit={submit}>
                <div>
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    className="mt-1"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="contact-phone">Mobile number</Label>
                  <Input
                    id="contact-phone"
                    className="mt-1"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="0300 1234567"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                </div>
                <div>
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    className="mt-1"
                    rows={4}
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder="How can we help?"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">{errors.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            )}
          </div>

          <div className="rounded-xl border border-primary/25 bg-accent/15 p-5">
            <h2 className="font-display text-lg font-semibold">Ordering instead?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Build your order online and choose delivery or pickup — free delivery above Rs 2,500
              across Rawalpindi and Islamabad.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/order">Order online</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/reservations">Reserve a table</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
