import Photo from "@/components/ui/Photo";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";
import { categoryColor, categoryLabel, type NewsItem } from "@/lib/news";

export default function NewsCard({ item, delay = 0 }: { item: NewsItem; delay?: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group bg-white rounded-[20px] overflow-hidden border border-line shadow-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative h-[180px] overflow-hidden">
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
        <span className="inline-flex items-center gap-[7px] font-sans font-bold text-[11.5px] tracking-[0.06em] uppercase text-muted-2">
          <i
            aria-hidden
            className="size-2 rounded-full"
            style={{ background: categoryColor[item.category] }}
          />
          {categoryLabel[item.category]}
        </span>
        <h3 className="font-serif text-[19px] text-navy mt-[11px] leading-[1.2]">{item.title}</h3>
        <p className="font-sans text-[14px] text-muted mt-2">{item.excerpt}</p>
      </div>
    </Reveal>
  );
}
