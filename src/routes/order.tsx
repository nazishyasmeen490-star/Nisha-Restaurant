import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useCart, type CartLine } from "@/components/cart-provider";
import { categories, itemsByCategory, type MenuItem } from "@/lib/menu";
import { formatPKR, site } from "@/lib/site";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Online | Nisha Restaurant Delivery & Pickup" },
      {
        name: "description",
        content:
          "Order karahi, BBQ, biryani and tandoor breads from Nisha Restaurant for home delivery in Rawalpindi and Islamabad, or pick up from Peshawar Road.",
      },
      { property: "og:title", content: "Order Online | Nisha Restaurant Delivery & Pickup" },
      {
        property: "og:description",
        content:
          "Build your order, choose delivery or pickup, and pay cash on arrival. Free delivery above Rs 2,500.",
      },
    ],
  }),
  component: OrderPage,
});

type Mode = "delivery" | "pickup";

type PlacedOrder = {
  id: string;
  mode: Mode;
  lines: CartLine[];
  subtotal: number;
  fee: number;
  total: number;
  name: string;
  phone: string;
  address: string;
  area: string;
  notes: string;
};

type FormState = {
  name: string;
  phone: string;
  address: string;
  area: string;
  notes: string;
};

const emptyForm: FormState = { name: "", phone: "", address: "", area: "", notes: "" };

function OrderPage() {
  const { lines, add, setQty, remove, clear, count, subtotal } = useCart();
  const [mode, setMode] = useState<Mode>("delivery");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const fee = useMemo(() => {
    if (mode === "pickup") return 0;
    if (subtotal === 0) return 0;
    return subtotal >= site.delivery.freeAbove ? 0 : site.delivery.fee;
  }, [mode, subtotal]);

  const total = subtotal + fee;
  const remainingForFree = Math.max(0, site.delivery.freeAbove - subtotal);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function placeOrder() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = form.phone.replace(/[^\d+]/g, "");
    if (!/^(?:\+92|92|0)?3\d{9}$/.test(digits))
      next.phone = "Enter a valid mobile number, e.g. 0300 1234567.";
    if (mode === "delivery") {
      if (form.address.trim().length < 8) next.address = "Add a house / street address.";
      if (!form.area) next.area = "Choose your delivery area.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPlaced({
      id: `NS-${Math.floor(100000 + Math.random() * 899999)}`,
      mode,
      lines,
      subtotal,
      fee,
      total,
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      area: form.area,
      notes: form.notes.trim(),
    });
    clear();
    setForm(emptyForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (placed) {
    const eta = placed.mode === "delivery" ? "35–50 minutes" : "20–25 minutes";
    const summary = placed.lines.map((line) => `${line.qty} × ${line.name}`).join(", ");
    const waText = encodeURIComponent(
      `Assalam-o-alaikum Nisha Restaurant! Order ${placed.id} (${placed.mode}). ${summary}. Total ${formatPKR(
        placed.total,
      )}. Name: ${placed.name}, Phone: ${placed.phone}${
        placed.mode === "delivery" ? `, Address: ${placed.address}, ${placed.area}` : ""
      }.`,
    );

    return (
      <div className="mx-auto max-w-3xl px-6 py-14">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
          <span className="flex size-12 items-center justify-center rounded-full bg-leaf/15 text-leaf">
            <CheckCircle2 className="size-6" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold md:text-4xl">
            Order {placed.id} is in the kitchen
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Shukriya, {placed.name}! We'll call {placed.phone} to confirm.{" "}
            {placed.mode === "delivery"
              ? `Delivery to ${placed.address}, ${placed.area} in about ${eta}.`
              : `Pickup from ${site.address.line1} in about ${eta}.`}
          </p>

          <dl className="mt-6 grid gap-4 rounded-xl bg-muted p-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Type</dt>
              <dd className="mt-1 font-semibold capitalize">{placed.mode}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Ready in</dt>
              <dd className="mt-1 font-semibold">{eta}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">Total</dt>
              <dd className="mt-1 font-semibold">{formatPKR(placed.total)}</dd>
            </div>
          </dl>

          <ul className="mt-6 divide-y divide-border text-sm">
            {placed.lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-4 py-2.5">
                <span>
                  {line.qty} × {line.name}
                </span>
                <span className="font-medium">{formatPKR(line.qty * line.price)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-4 py-2.5 text-muted-foreground">
              <span>{placed.mode === "delivery" ? "Delivery" : "Pickup"}</span>
              <span>{placed.fee === 0 ? "Free" : formatPKR(placed.fee)}</span>
            </li>
            <li className="flex justify-between gap-4 py-2.5 font-display text-lg font-semibold">
              <span>Total</span>
              <span>{formatPKR(placed.total)}</span>
            </li>
          </ul>

          <p className="mt-4 rounded-lg border border-border bg-background p-3 text-xs text-muted-foreground">
            Payment is collected on {placed.mode === "delivery" ? "delivery" : "pickup"} — cash,
            card or JazzCash/Easypaisa at the counter. This is a demo order flow; nothing has been
            charged.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={`${site.whatsappHref}?text=${waText}`} target="_blank" rel="noreferrer">
                Send order on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={site.phoneHref}>Call the restaurant</a>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/menu">Back to menu</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Order online
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Build your order</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Delivery across Rawalpindi and Islamabad, or pick it up hot from Peshawar Road. Free
            delivery above {formatPKR(site.delivery.freeAbove)}.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
          <Clock className="size-3.5 text-primary" /> Kitchen open 12:00 PM – 12:00 AM
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        {/* Menu picker */}
        <div>
          <Tabs defaultValue="bbq">
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-4">
                <p className="mb-3 text-sm text-muted-foreground">{category.blurb}</p>
                <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                  {itemsByCategory(category.id).map((item) => (
                    <OrderRow
                      key={item.id}
                      item={item}
                      qty={lines.find((line) => line.id === item.id)?.qty ?? 0}
                      onAdd={() => add({ id: item.id, name: item.name, price: item.price })}
                      onQty={(qty) => setQty(item.id, qty)}
                    />
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Summary */}
        <aside id="checkout" className="lg:sticky lg:top-24">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Your order</h2>
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShoppingBag className="size-3.5" /> {count} item{count === 1 ? "" : "s"}
              </span>
            </div>

            {lines.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                Nothing added yet. Pick a dish from the list and it will show up here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {lines.map((line) => (
                  <li key={line.id} className="flex items-start gap-2 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{line.name}</p>
                      <p className="text-xs text-muted-foreground">{formatPKR(line.price)}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex items-center rounded-md border border-border">
                          <button
                            type="button"
                            aria-label={`Remove one ${line.name}`}
                            className="px-1.5 py-0.5 text-muted-foreground hover:text-primary"
                            onClick={() => setQty(line.id, line.qty - 1)}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one ${line.name}`}
                            className="px-1.5 py-0.5 text-muted-foreground hover:text-primary"
                            onClick={() => setQty(line.id, line.qty + 1)}
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${line.name}`}
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => remove(line.id)}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                    <span className="text-sm font-semibold">
                      {formatPKR(line.price * line.qty)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Mode toggle */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {(
                [
                  { value: "delivery", label: "Delivery", icon: Truck },
                  { value: "pickup", label: "Pickup", icon: Store },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setMode(option.value)}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                    mode === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  <option.icon className="size-4" /> {option.label}
                </button>
              ))}
            </div>

            {mode === "delivery" && subtotal > 0 && remainingForFree > 0 && (
              <p className="mt-3 rounded-lg bg-accent/20 px-3 py-2 text-xs text-accent-foreground">
                Add {formatPKR(remainingForFree)} more for free delivery.
              </p>
            )}

            {/* Details */}
            <div className="mt-5 space-y-3">
              <div>
                <Label htmlFor="order-name">Name</Label>
                <Input
                  id="order-name"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  placeholder="Your name"
                  className="mt-1"
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="order-phone">Mobile number</Label>
                <Input
                  id="order-phone"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  placeholder="0300 1234567"
                  className="mt-1"
                />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>

              {mode === "delivery" && (
                <>
                  <div>
                    <Label htmlFor="order-area">Delivery area</Label>
                    <select
                      id="order-area"
                      value={form.area}
                      onChange={(event) => update("area", event.target.value)}
                      className="mt-1 h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="">Select your area</option>
                      {site.delivery.areas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                    {errors.area && <p className="mt-1 text-xs text-destructive">{errors.area}</p>}
                  </div>
                  <div>
                    <Label htmlFor="order-address">Address</Label>
                    <Input
                      id="order-address"
                      value={form.address}
                      onChange={(event) => update("address", event.target.value)}
                      placeholder="House, street, landmark"
                      className="mt-1"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-destructive">{errors.address}</p>
                    )}
                  </div>
                </>
              )}

              <div>
                <Label htmlFor="order-notes">Notes for the kitchen</Label>
                <Textarea
                  id="order-notes"
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  placeholder="Mild, extra green chilli, no onion in salad…"
                  rows={2}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Totals */}
            <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <dt>Subtotal</dt>
                <dd>{formatPKR(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <dt>{mode === "delivery" ? "Delivery" : "Pickup"}</dt>
                <dd>{fee === 0 ? "Free" : formatPKR(fee)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 font-display text-lg font-semibold">
                <dt>Total</dt>
                <dd>{formatPKR(total)}</dd>
              </div>
            </dl>

            <Button
              size="lg"
              className="mt-4 w-full"
              disabled={lines.length === 0}
              onClick={placeOrder}
            >
              Place order · {formatPKR(total)}
            </Button>
            <p className="mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">
              Pay on {mode === "delivery" ? "delivery" : "pickup"} — cash, card or wallet at the
              counter. Demo checkout, no payment is taken online.
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-border bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">Delivery timings</p>
            <p className="mt-1">
              Rawalpindi 30–40 min · Islamabad 40–55 min. Last delivery order 11:15 PM. For orders
              over {formatPKR(10000)} call {site.phone}.
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground">
          Prefer to talk it through? Our counter answers until midnight.
        </p>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <a href={site.phoneHref}>{site.phone}</a>
          </Button>
          <Button asChild>
            <Link to="/reservations">
              Book a table instead <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function OrderRow({
  item,
  qty,
  onAdd,
  onQty,
}: {
  item: MenuItem;
  qty: number;
  onAdd: () => void;
  onQty: (qty: number) => void;
}) {
  return (
    <li className="flex items-start gap-3 p-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <p className="font-medium text-foreground">{item.name}</p>
          {item.tags?.[0] && (
            <span className="rounded bg-accent/25 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
              {item.tags[0]}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
        <p className="mt-1.5 text-sm font-semibold text-foreground">{formatPKR(item.price)}</p>
      </div>
      {qty === 0 ? (
        <Button size="sm" variant="outline" onClick={onAdd} className="shrink-0">
          <Plus className="size-3.5" /> Add
        </Button>
      ) : (
        <div className="flex shrink-0 items-center rounded-md border border-primary/40 bg-primary/5">
          <button
            type="button"
            aria-label={`Remove one ${item.name}`}
            className="px-2 py-1.5 text-primary"
            onClick={() => onQty(qty - 1)}
          >
            <Minus className="size-3.5" />
          </button>
          <span className="min-w-6 text-center text-sm font-semibold">{qty}</span>
          <button
            type="button"
            aria-label={`Add one ${item.name}`}
            className="px-2 py-1.5 text-primary"
            onClick={() => onQty(qty + 1)}
          >
            <Plus className="size-3.5" />
          </button>
        </div>
      )}
    </li>
  );
}
