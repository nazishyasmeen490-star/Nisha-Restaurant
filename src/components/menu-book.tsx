import { ChevronLeft, ChevronRight, Flame, Leaf, Plus } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent,
} from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import { bookPages } from "@/lib/menu-book";
import { categories, type MenuItem } from "@/lib/menu";
import { formatPKR } from "@/lib/site";
import { cn } from "@/lib/utils";

type Side = "left" | "right" | "full";
type Dir = "next" | "prev";
type Flip = { from: number; to: number; dir: Dir };
type Curl = { dir: Dir; from: number; to: number; length: number };
type Drag = {
  dir: Dir;
  from: number;
  to: number;
  startX: number;
  startY: number;
  maxLength: number;
  fullLength: number;
  length: number;
};

/** Two pages side by side from this width up; one page at a time below it. */
const SPREAD_QUERY = "(min-width: 900px)";

/** How far the corner has to be peeled before the page actually turns. */
const COMMIT_LENGTH = 64;

/** The page keeps everything except the triangle lifted off this corner. */
function peelPolygon(dir: Dir, length: number) {
  const l = Math.max(0, Math.round(length));
  return dir === "next"
    ? `polygon(0 0, 100% 0, 100% calc(100% - ${l}px), calc(100% - ${l}px) 100%, 0 100%)`
    : `polygon(0 0, 100% 0, 100% 100%, ${l}px 100%, 0 calc(100% - ${l}px))`;
}

/** The lifted triangle itself — what the curled corner reveals underneath. */
function peeledTriangle(dir: Dir, length: number) {
  const l = Math.max(0, Math.round(length));
  return dir === "next"
    ? `polygon(100% calc(100% - ${l}px), 100% 100%, calc(100% - ${l}px) 100%)`
    : `polygon(0 calc(100% - ${l}px), ${l}px 100%, 0 100%)`;
}

export function MenuBook() {
  const [perView, setPerView] = useState(2);
  const [page, setPage] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const [curl, setCurl] = useState<Curl | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const query = window.matchMedia(SPREAD_QUERY);
    const sync = () => setPerView(query.matches ? 2 : 1);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const step = perView === 2 ? 2 : 1;
  const lastPage = perView === 2 ? bookPages.length - 2 : bookPages.length - 1;

  // Keep the page index valid (and even) when the layout switches.
  useEffect(() => {
    setPage((current) => {
      const snapped = perView === 2 ? current - (current % 2) : current;
      return Math.min(Math.max(0, snapped), lastPage);
    });
  }, [perView, lastPage]);

  // Deep links from the home page category cards: /menu#karahi opens that spread.
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.replace("#", "");
      const index = categories.findIndex((category) => category.id === id);
      if (index >= 0) {
        setFlip(null);
        setCurl(null);
        setPage(index * 2);
      }
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);

  const go = useCallback(
    (dir: Dir) => {
      if (flip || curl) return;
      const target = dir === "next" ? page + step : page - step;
      if (target < 0 || target > lastPage) return;
      setFlip({ from: page, to: target, dir });
    },
    [flip, curl, page, step, lastPage],
  );

  const handleAnimationEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (!flip) return;
    if (event.animationName !== "book-flip-next" && event.animationName !== "book-flip-prev")
      return;
    setPage(flip.to);
    setFlip(null);
  };

  // ── Draggable page-curl corner ────────────────────────────────
  const beginCurl = (dir: Dir, event: ReactPointerEvent<HTMLButtonElement>) => {
    if (flip || curl) return;
    const target = dir === "next" ? page + step : page - step;
    if (target < 0 || target > lastPage) return;

    const slot = event.currentTarget.closest("[data-page-slot]");
    const rect = slot?.getBoundingClientRect();
    const width = rect?.width ?? 360;
    const height = rect?.height ?? 480;

    dragRef.current = {
      dir,
      from: page,
      to: target,
      startX: event.clientX,
      startY: event.clientY,
      maxLength: Math.max(96, 0.42 * Math.min(width, height)),
      fullLength: width + height,
      length: 0,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setCurl({ dir, from: page, to: target, length: 0 });
  };

  const moveCurl = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = drag.dir === "next" ? drag.startX - event.clientX : event.clientX - drag.startX;
    const dy = drag.startY - event.clientY;
    const distance = Math.max(0, (dx + dy) / 2);
    drag.length = Math.min(distance * 1.7, drag.maxLength);
    setCurl((current) => (current ? { ...current, length: drag.length } : current));
  };

  const endCurl = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;

    const commit = drag.length >= Math.min(COMMIT_LENGTH, drag.maxLength * 0.55);
    const from = drag.length;
    const to = commit ? drag.fullLength : 0;
    const duration = commit ? 460 : 240;
    const started = performance.now();

    cancelAnimationFrame(rafRef.current);

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = commit ? 1 - Math.pow(1 - t, 2.4) : 1 - Math.pow(1 - t, 2);
      const length = from + (to - from) * eased;
      setCurl((current) => (current ? { ...current, length } : current));

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      if (commit) setPage(drag.to);
      setCurl(null);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[data-curl-handle]")) {
      touchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(dx < 0 ? "next" : "prev");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go("next");
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go("prev");
    }
  };

  // What sits underneath the turning leaf, and what the leaf itself carries.
  const view = flip
    ? perView === 2
      ? flip.dir === "next"
        ? { left: flip.from, right: flip.to + 1 }
        : { left: flip.to, right: flip.from + 1 }
      : { left: null, right: flip.to }
    : perView === 2
      ? { left: page, right: page + 1 }
      : { left: null, right: page };

  const leaf = flip
    ? perView === 2
      ? flip.dir === "next"
        ? { front: flip.from + 1, back: flip.to, side: "right" as Side }
        : { front: flip.from, back: flip.to + 1, side: "left" as Side }
      : { front: flip.from, back: flip.to, side: "full" as Side }
    : null;

  const leafOrigin =
    leaf && (leaf.side === "right" || (leaf.side === "full" && flip?.dir === "next"))
      ? "origin-left"
      : "origin-right";

  const spreadIndex = Math.min(Math.floor(page / 2), categories.length - 1);
  const canPrev = page > 0;
  const canNext = page < lastPage;

  // Which physical page is being peeled, and what it reveals underneath.
  const activeSlot: "left" | "right" | null = curl
    ? perView === 2
      ? curl.dir === "next"
        ? "right"
        : "left"
      : "right"
    : null;

  const curlTarget = curl
    ? perView === 2
      ? curl.dir === "next"
        ? curl.to + 1
        : curl.to
      : curl.to
    : null;

  const renderSlot = (
    slot: "left" | "right",
    currentIndex: number,
    side: "left" | "right",
    className: string,
  ) => {
    const active = curl && activeSlot === slot ? curl : null;
    // The handle stays mounted while it is being dragged (pointer capture
    // lives on it); the flap simply covers it as the corner peels away.
    const showNext = !flip && canNext && slot === "right";
    const showPrev = !flip && canPrev && (perView === 2 ? slot === "left" : true);

    return (
      <div data-page-slot className={cn("relative overflow-hidden", className)}>
        {active && curlTarget !== null && (
          <div className="absolute inset-0">
            <BookPageView pageIndex={curlTarget} side={side} />
          </div>
        )}

        <div
          className="absolute inset-0"
          style={active ? { clipPath: peelPolygon(active.dir, active.length) } : undefined}
        >
          <BookPageView pageIndex={currentIndex} side={side} />
        </div>

        {active && active.length > 0.5 && (
          <>
            <div
              aria-hidden="true"
              className={cn(
                "curl-underlay",
                active.dir === "next" ? "curl-underlay--next" : "curl-underlay--prev",
              )}
              style={{ clipPath: peeledTriangle(active.dir, active.length) }}
            />
            <div
              aria-hidden="true"
              className={cn(
                "curl-flap",
                active.dir === "next" ? "curl-flap--next" : "curl-flap--prev",
              )}
              style={{ width: active.length, height: active.length }}
            >
              <span className="curl-flap__paper" />
            </div>
          </>
        )}

        {showNext && (
          <button
            type="button"
            data-curl-handle
            aria-label="Drag this corner to turn to the next page"
            className="curl-handle curl-handle--next"
            onPointerDown={(event) => beginCurl("next", event)}
            onPointerMove={moveCurl}
            onPointerUp={endCurl}
            onPointerCancel={endCurl}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                go("next");
              }
            }}
          >
            <span className="curl-handle__fold" />
          </button>
        )}

        {showPrev && (
          <button
            type="button"
            data-curl-handle
            aria-label="Drag this corner to turn back to the previous page"
            className="curl-handle curl-handle--prev"
            onPointerDown={(event) => beginCurl("prev", event)}
            onPointerMove={moveCurl}
            onPointerUp={endCurl}
            onPointerCancel={endCurl}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                go("prev");
              }
            }}
          >
            <span className="curl-handle__fold" />
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-2xl border border-secondary/40 bg-secondary p-2 shadow-2xl sm:p-3">
        <div className="texture-wood pointer-events-none absolute inset-0 opacity-60" />

        <div
          className="book-scene relative overflow-hidden rounded-xl bg-card"
          tabIndex={0}
          role="group"
          aria-roledescription="menu book"
          aria-label="Nisha Restaurant menu book — drag a page corner, swipe, or use the arrows to turn pages"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onKeyDown={onKeyDown}
        >
          <div className="flex h-[520px] sm:h-[560px] lg:h-[600px]">
            {view.left !== null &&
              renderSlot("left", view.left, "left", "w-1/2 border-r border-border/70")}
            {renderSlot(
              "right",
              view.right,
              perView === 2 ? "right" : "left",
              perView === 2 ? "w-1/2" : "w-full",
            )}
          </div>

          {leaf && flip && (
            <div
              key={`${flip.from}-${flip.to}`}
              className={cn(
                "book-leaf",
                flip.dir === "next" ? "book-leaf--next" : "book-leaf--prev",
                leafOrigin,
                leaf.side === "right" && "left-1/2 right-0",
                leaf.side === "left" && "left-0 right-1/2",
                leaf.side === "full" && "inset-x-0",
              )}
              onAnimationEnd={handleAnimationEnd}
            >
              <div className="book-face">
                <BookPageView
                  pageIndex={leaf.front}
                  side={leaf.side === "left" ? "left" : "right"}
                />
                <div className="book-face-shade" />
              </div>
              <div className="book-face book-face--back">
                <BookPageView
                  pageIndex={leaf.back}
                  side={leaf.side === "left" ? "right" : "left"}
                />
                <div className="book-face-shade" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => go("prev")}
            disabled={!canPrev || !!flip || !!curl}
            aria-label="Previous page"
            className="h-10"
          >
            <ChevronLeft className="size-4" />
            <span className="hidden sm:inline">Previous</span>
          </Button>

          <p className="hidden text-xs text-muted-foreground sm:block" aria-live="polite">
            Spread {spreadIndex + 1} of {categories.length} ·{" "}
            <span className="font-semibold text-foreground">{categories[spreadIndex]?.label}</span>
          </p>

          <Button
            type="button"
            onClick={() => go("next")}
            disabled={!canNext || !!flip || !!curl}
            aria-label="Next page"
            className="h-10"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {categories.map((category, index) => {
            const active = spreadIndex === index;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  if (flip || curl) return;
                  setPage(Math.min(index * 2, lastPage));
                }}
                aria-label={`Open ${category.label}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "h-2 rounded-full transition-all",
                  active ? "w-7 bg-primary" : "w-2 bg-border hover:bg-primary/50",
                )}
              />
            );
          })}
        </div>

        <p className="text-center text-xs text-muted-foreground sm:hidden">
          {categories[spreadIndex]?.label} · drag a page corner, swipe, or tap the arrows
        </p>
      </div>
    </div>
  );
}

function BookPageView({ pageIndex, side }: { pageIndex: number; side: "left" | "right" }) {
  const page = bookPages[pageIndex];
  if (!page) return null;

  return (
    <div className="relative flex h-full flex-col bg-card">
      <div className="texture-dots pointer-events-none absolute inset-0 opacity-30" />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 w-14",
          side === "left"
            ? "right-0 bg-linear-to-l from-ink/12 to-transparent"
            : "left-0 bg-linear-to-r from-ink/12 to-transparent",
        )}
      />

      <div className="relative flex h-full min-h-0 flex-col px-4 py-4 sm:px-6 sm:py-6">
        <header className="shrink-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
              {page.part === "opening" ? "Nisha menu" : `${page.label} · continued`}
            </p>
            <span className="font-display text-sm text-primary/50" lang="ur" dir="rtl">
              {page.urdu}
            </span>
          </div>
          <div className="mt-2 border-b border-border pb-2">
            <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">
              {page.part === "opening" ? page.label : "More from the kitchen"}
            </h3>
          </div>
          {page.part === "opening" && (
            <>
              <img
                src={page.image}
                alt={page.label}
                loading="lazy"
                className="mt-3 h-20 w-full rounded-lg object-cover sm:h-24"
              />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{page.blurb}</p>
            </>
          )}
        </header>

        <ul className="mt-2 min-h-0 flex-1 divide-y divide-border/60 overflow-y-auto pr-1">
          {page.items.map((item) => (
            <MenuRow key={item.id} item={item} />
          ))}
        </ul>

        {page.part === "closing" && (
          <p className="mt-3 shrink-0 rounded-lg bg-muted/70 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
            Prices in PKR, inclusive of taxes. Ask for mild, medium or full Punjabi heat.
          </p>
        )}

        <footer className="mt-2 flex shrink-0 items-center justify-center gap-2 border-t border-border pt-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Nisha Restaurant</span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>{pageIndex + 1}</span>
        </footer>
      </div>
    </div>
  );
}

function MenuRow({ item }: { item: MenuItem }) {
  const { add } = useCart();

  return (
    <li className="flex items-start gap-2 py-2.5">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h4 className="font-display text-[15px] font-semibold leading-tight text-foreground">
            {item.name}
          </h4>
          <span className="mb-1 flex-1 border-b border-dotted border-border" />
          <span className="shrink-0 text-sm font-semibold text-primary">
            {formatPKR(item.price)}
          </span>
        </div>
        <p className="mt-0.5 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
          {item.veg && (
            <Leaf className="mt-0.5 size-3 shrink-0 text-leaf" aria-label="Vegetarian" />
          )}
          {item.spicy && (
            <Flame className="mt-0.5 size-3 shrink-0 text-primary" aria-label="Spicy" />
          )}
          <span className="line-clamp-3 sm:line-clamp-2">{item.description}</span>
        </p>
      </div>
      <button
        type="button"
        aria-label={`Add ${item.name} to your order`}
        onClick={() => {
          add({ id: item.id, name: item.name, price: item.price });
          toast.success(`${item.name} added to your order`);
        }}
        className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <Plus className="size-3.5" />
      </button>
    </li>
  );
}
