import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone, MessageCircle } from "lucide-react";

import { site } from "@/lib/site";

const explore = [
  { to: "/menu", label: "Full menu" },
  { to: "/order", label: "Order online" },
  { to: "/reservations", label: "Table reservations" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact & map" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-20 bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-accent-foreground">
                N
              </span>
              <div>
                <p className="font-display text-lg font-semibold">Nisha Restaurant</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-secondary-foreground/60">
                  Since {site.since} · Rawalpindi
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
              A family kitchen serving Punjabi tarka, coal-grilled kababs and karahi cooked to order
              — the way Rawalpindi has always liked it.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-secondary-foreground/75 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Opening hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-secondary-foreground/75">
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="block font-medium text-secondary-foreground">{row.days}</span>
                  <span className="text-secondary-foreground/60">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Find us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/75">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={site.phoneHref} className="hover:text-accent">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" />
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  WhatsApp {site.whatsapp}
                </a>
              </li>
              <li className="flex gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>Dine-in · Takeaway · Delivery · Family hall</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-secondary-foreground/15 pt-6 text-xs text-secondary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nisha Restaurant. All rights reserved.</p>
          <p>All prices in PKR, inclusive of taxes. Halal kitchen.</p>
        </div>
      </div>
    </footer>
  );
}
