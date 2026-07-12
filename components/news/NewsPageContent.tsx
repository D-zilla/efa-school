"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";
import { categoryColor, categoryLabel, type NewsItem } from "@/lib/news";

const TABS = ["All", "Notices", "Events", "Achievements", "Sports"] as const;

const tabToCategories: Record<(typeof TABS)[number], string[] | null> = {
  All: null,
  Notices: ["notice", "admissions"],
  Events: ["event"],
  Achievements: ["achievement"],
  Sports: ["sports"],
};

/** Filterable news grid (client-side tabs; cards render server-provided data). */
export default function NewsPageContent({ items }: { items: NewsItem[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const cats = tabToCategories[tab];
  const visible = cats ? items.filter((i) => cats.includes(i.category)) : items;

  return (
    <>
      <Reveal className="flex flex-wrap gap-2.5 mt-[46px]">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
            className={`font-sans font-semibold text-[14px] px-[18px] py-[9px] rounded-full border-[1.5px] cursor-pointer transition-all duration-150 ${
              tab === t
                ? "bg-navy border-navy text-white"
                : "bg-white border-line-2 text-muted hover:border-navy hover:text-navy"
            }`}
          >
            {t}
          </button>
        ))}
      </Reveal>

      {visible.length === 0 ? (
        <div className="mt-[30px] rounded-[20px] border border-dashed border-line-2 p-12 text-center font-sans text-[15px] text-muted">
          No updates in this category yet — check back soon.
        </div>
      ) : (
        <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-[30px]">
          {visible.map((item, i) => (
            <Reveal
              key={item.id}
              as="article"
              delay={(i % 3) * 80}
              className="group bg-white rounded-[20px] overflow-hidden border border-line shadow-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-md"
            >
              <div className="relative h-[185px] overflow-hidden">
                <span className="absolute top-3.5 left-3.5 z-[2] bg-white rounded-[12px] px-3 py-2 text-center shadow-sm">
                  <span className="block font-serif text-[20px] font-bold text-navy leading-none">
                    {item.day}
                  </span>
                  <span className="block font-sans text-[10.5px] font-bold tracking-[0.08em] uppercase text-saffron-deep">
                    {item.month}
                  </span>
                </span>
                {item.image ? (
                  <Photo
                    src={item.image.src}
                    alt={item.image.alt}
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="h-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Placeholder label={item.title} className="h-full" />
                )}
              </div>
              <div className="p-[22px]">
                <span
                  className="inline-flex items-center gap-[7px] font-sans font-bold text-[11.5px] tracking-[0.07em] uppercase"
                  style={{ color: categoryColor[item.category] }}
                >
                  <i aria-hidden className="size-2 rounded-full" style={{ background: categoryColor[item.category] }} />
                  {categoryLabel[item.category]}
                </span>
                <h3 className="font-serif text-[19px] text-navy mt-[11px] leading-[1.2]">{item.title}</h3>
                <p className="font-sans text-[14px] text-muted mt-2 leading-[1.55]">{item.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[13.5px] text-saffron-deep mt-3.5">
                  Read more
                  <ArrowRight className="size-[15px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </>
  );
}
