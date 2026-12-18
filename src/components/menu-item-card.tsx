import { Flame, Leaf, Plus } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import { formatPKR } from "@/lib/site";
import type { MenuItem } from "@/lib/menu";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { add } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
      {item.image ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
          {item.tags?.[0] && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground hover:bg-accent">
              {item.tags[0]}
            </Badge>
          )}
        </div>
      ) : (
        <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-2 overflow-hidden bg-linear-to-br from-muted to-accent/25 texture-dots">
          <span className="font-display text-4xl leading-none text-primary/45" lang="ur" dir="rtl">
            {item.urdu ?? item.name}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Nisha kitchen
          </span>
          {item.tags?.[0] && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground hover:bg-accent">
              {item.tags[0]}
            </Badge>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
              {item.name}
            </h3>
            {item.urdu && (
              <p className="mt-0.5 text-sm text-muted-foreground" lang="ur" dir="rtl">
                {item.urdu}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
            {item.veg && (
              <span title="Vegetarian" className="text-leaf">
                <Leaf className="size-3.5" />
              </span>
            )}
            {item.spicy && (
              <span title="Spicy" className="text-primary">
                <Flame className="size-3.5" />
              </span>
            )}
          </div>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-display text-lg font-semibold text-foreground">
            {formatPKR(item.price)}
          </span>
          <Button
            size="sm"
            onClick={() => {
              add({ id: item.id, name: item.name, price: item.price });
              toast.success(`${item.name} added to your order`);
            }}
          >
            <Plus className="size-3.5" /> Add
          </Button>
        </div>
      </div>
    </article>
  );
}
