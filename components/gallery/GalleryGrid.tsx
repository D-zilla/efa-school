"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: "Campus" | "Classrooms" | "Events" | "Sports";
  caption: string;
  /** masonry tile height variant */
  h: 1 | 2 | 3;
};

const TABS = ["All", "Campus", "Classrooms", "Events", "Sports"] as const;
const heights = { 1: "h-[200px]", 2: "h-[270px]", 3: "h-[330px]" } as const;

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

  const visible = tab === "All" ? items : items.filter((i) => i.category === tab);

  return (
    <>
      <Reveal className="flex flex-wrap gap-2.5 justify-center mt-10">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
            className={`font-sans font-semibold text-[14px] px-5 py-[9px] rounded-full border-[1.5px] cursor-pointer transition-all duration-150 ${
              tab === t
                ? "bg-navy border-navy text-white"
                : "bg-white border-line-2 text-muted hover:border-navy hover:text-navy"
            }`}
          >
            {t}
          </button>
        ))}
      </Reveal>

      <div className="columns-4 max-nav:columns-2 max-sm:columns-1 gap-4 mt-[42px]">
        {visible.map((item) => (
          <button
            key={item.src + item.title}
            type="button"
            onClick={() => setActive(item)}
            className="group relative block w-full break-inside-avoid mb-4 rounded-[16px] overflow-hidden shadow-sm cursor-pointer text-left"
            aria-label={`View photo: ${item.title}`}
          >
            <div className={`relative w-full ${heights[item.h]}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute inset-0 flex items-end p-[18px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              style={{ background: "linear-gradient(to top, rgba(15,25,58,.78), transparent 55%)" }}
            >
              <span className="text-white font-sans">
                <span className="block font-bold text-[15px]">{item.title}</span>
                <span className="block text-[12.5px] text-[#c8d0e8] mt-[3px]">{item.caption}</span>
              </span>
            </span>
            <span
              aria-hidden
              className="absolute top-3.5 right-3.5 flex size-[34px] items-center justify-center rounded-full bg-white/92 opacity-0 scale-80 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
            >
              <ZoomIn className="size-[17px] text-navy" />
            </span>
          </button>
        ))}
      </div>

      {/* lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-10 max-sm:p-4"
          style={{ background: "rgba(9,14,30,.92)" }}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-6 right-[30px] flex size-[46px] items-center justify-center rounded-full bg-white/12 text-white cursor-pointer transition-colors duration-150 hover:bg-white/25"
          >
            <X className="size-6" aria-hidden />
          </button>
          <figure className="max-w-[880px] w-full">
            <div className="relative h-[520px] max-sm:h-[320px] rounded-[16px] overflow-hidden">
              <Image src={active.src} alt={active.alt} fill sizes="880px" className="object-contain" />
            </div>
            <figcaption className="text-white font-sans text-center mt-[18px]">
              <div className="font-bold text-[19px]">{active.title}</div>
              <div className="text-[14px] text-[#aeb8d6] mt-[5px]">{active.category}</div>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
