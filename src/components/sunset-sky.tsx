import { useEffect, useRef } from "react";

function ramp(value: number, from: number, to: number) {
  if (to === from) return value >= to ? 1 : 0;
  return Math.min(1, Math.max(0, (value - from) / (to - from)));
}

/**
 * Fixed sky behind the home page. As the visitor scrolls, the day sky
 * cross-fades through golden hour and sunset into deep dusk, while the sun
 * sinks below the horizon. Values are written straight to CSS custom
 * properties on a rAF tick, so scrolling never re-renders React.
 */
export function SunsetSky() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 8 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      const toGolden = ramp(progress, 0.02, 0.32);
      const toSunset = ramp(progress, 0.32, 0.58);
      const toDusk = ramp(progress, 0.58, 0.84);

      element.style.setProperty("--sky-day", (1 - toGolden).toFixed(3));
      element.style.setProperty("--sky-golden", (toGolden * (1 - toSunset)).toFixed(3));
      element.style.setProperty("--sky-sunset", (toSunset * (1 - toDusk)).toFixed(3));
      element.style.setProperty("--sky-dusk", toDusk.toFixed(3));

      const sunY = 72 - 100 * ramp(progress, 0, 0.88);
      element.style.setProperty("--sun-y", `${sunY.toFixed(2)}%`);
      element.style.setProperty("--sun-scale", (1 + 0.5 * ramp(progress, 0.08, 0.8)).toFixed(3));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="sunset-sky pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="sunset-layer sunset-layer--day" />
      <div className="sunset-layer sunset-layer--golden" />
      <div className="sunset-layer sunset-layer--sunset" />
      <div className="sunset-layer sunset-layer--dusk" />
      <div className="sunset-stars" />
      <div className="sunset-sun" />
      <div className="sunset-haze" />
    </div>
  );
}
