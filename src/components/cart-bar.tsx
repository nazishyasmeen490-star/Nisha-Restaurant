import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

import { CartSheet } from "@/components/cart-sheet";
import { useCart } from "@/components/cart-provider";
import { formatPKR } from "@/lib/site";

export function CartBar() {
  const { count, subtotal } = useCart();
  const [open, setOpen] = useState(false);

  if (count === 0) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 p-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-between gap-3 rounded-lg bg-primary px-4 py-3 text-primary-foreground"
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <ShoppingBag className="size-4" /> {count} item{count === 1 ? "" : "s"}
          </span>
          <span className="text-sm font-semibold">{formatPKR(subtotal)} · View order</span>
        </button>
      </div>
      <CartSheet open={open} onOpenChange={setOpen} />
    </>
  );
}

export function OrderOnlineLink({ className }: { className?: string }) {
  return (
    <Link to="/order" className={className}>
      Order online
    </Link>
  );
}
