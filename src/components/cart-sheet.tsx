import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/components/cart-provider";
import { formatPKR, site } from "@/lib/site";

export function CartSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lines, setQty, remove, clear, subtotal, count } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 border-l-border bg-background sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="font-display text-2xl">Your order</SheetTitle>
          <SheetDescription>
            {count === 0
              ? "Nothing here yet — add something from the menu."
              : `${count} item${count === 1 ? "" : "s"} from the Nisha kitchen.`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <ShoppingBag className="size-6" />
              </div>
              <p className="text-sm text-muted-foreground">
                Your cart is empty. Start with a karahi and a basket of roghni naan.
              </p>
              <Button asChild variant="outline">
                <Link to="/menu" onClick={() => onOpenChange(false)}>
                  Browse the menu
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {lines.map((line) => (
                <li key={line.id} className="flex items-start gap-3 px-1 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">{line.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPKR(line.price)} each</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center rounded-md border border-border">
                        <button
                          type="button"
                          aria-label={`Remove one ${line.name}`}
                          className="px-2 py-1 text-muted-foreground transition-colors hover:text-primary"
                          onClick={() => setQty(line.id, line.qty - 1)}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-sm font-semibold">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one ${line.name}`}
                          className="px-2 py-1 text-muted-foreground transition-colors hover:text-primary"
                          onClick={() => setQty(line.id, line.qty + 1)}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs text-muted-foreground underline-offset-2 hover:text-destructive hover:underline"
                        onClick={() => remove(line.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 font-semibold text-foreground">
                    {formatPKR(line.price * line.qty)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <SheetFooter className="flex-col gap-3 border-t border-border pt-4 sm:flex-col sm:space-x-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-display text-xl font-semibold">{formatPKR(subtotal)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Delivery {formatPKR(site.delivery.fee)} · free above{" "}
              {formatPKR(site.delivery.freeAbove)}
            </p>
            <Button asChild size="lg" className="w-full">
              <Link to="/order" onClick={() => onOpenChange(false)}>
                Continue to checkout
              </Link>
            </Button>
            <button
              type="button"
              onClick={clear}
              className="mx-auto flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
            >
              <Trash2 className="size-3.5" /> Clear cart
            </button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
