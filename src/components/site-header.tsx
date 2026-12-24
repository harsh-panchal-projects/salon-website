"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function SiteHeader({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    const scrollPosition = () =>
      Math.max(
        0,
        Math.min(
          window.scrollY,
          document.documentElement.scrollHeight - window.innerHeight,
        ),
      );

    let previousY = scrollPosition();
    let distance = 0;
    let frame = 0;
    let hidden = false;

    element.dataset.scrolled = String(previousY > 0);

    const update = () => {
      frame = 0;
      const y = scrollPosition();
      const delta = y - previousY;
      previousY = y;

      // Accumulate movement in one direction so small trackpad/touch movements
      // do not repeatedly toggle the header. Clamp overscroll at either edge.
      if (delta !== 0) {
        distance =
          Math.sign(delta) === Math.sign(distance) ? distance + delta : delta;
      }

      if (y <= element.offsetHeight) {
        hidden = false;
        distance = 0;
      } else if (Math.abs(distance) >= 8) {
        hidden = distance > 0;
      }

      element.dataset.hidden = String(hidden);
      element.dataset.scrolled = String(y > 0);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      previousY = scrollPosition();
      distance = 0;
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={header} className={className}>
      {children}
    </header>
  );
}
