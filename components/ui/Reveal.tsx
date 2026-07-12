"use client";

import { useEffect, useRef, useState, type ElementType, type HTMLAttributes } from "react";

type RevealProps = {
  /** element to render — the Reveal IS the animated node, no extra wrapper */
  as?: ElementType;
  /** "scale" starts at scale(.96) instead of translateY (used for photos) */
  variant?: "up" | "scale";
  /** per-element stagger delay in ms (0/80/160/240/320…) */
  delay?: number;
} & HTMLAttributes<HTMLElement>;

/**
 * Scroll-reveal wrapper. CSS (globals.css) only hides content when <html> has
 * `.js-anim`, so no-JS visitors and crawlers always see everything. A 2s
 * safety timeout force-reveals in case the observer never fires.
 */
export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className,
  style,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    // safety net: never leave content hidden
    const t = setTimeout(() => setShown(true), 2000);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant === "scale" ? "scale" : ""}
      className={shown ? `${className ?? ""} in`.trim() : className}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
