import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import NewsCard from "@/components/home/NewsCard";
import { getLatestNews } from "@/lib/news";

export { NewsSectionSkeleton } from "@/components/ui/Skeleton";

/** Data-driven section: fetches the latest 3 items server-side. */
export default async function NewsSection() {
  const items = await getLatestNews(3);

  return (
    <section id="news" className="bg-paper py-[88px] max-nav:py-16">
      <div className="wrap">
        <Reveal className="flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-5">
          <div>
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              What&rsquo;s Happening
            </div>
            <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
              News &amp; Events
            </h2>
          </div>
          <Button href="/news" variant="ghost">
            All updates
          </Button>
        </Reveal>

        {items.length === 0 ? (
          <div className="mt-11 rounded-[20px] border border-dashed border-line-2 p-12 text-center font-sans text-[15px] text-muted">
            No updates yet — check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-11">
            {items.map((item, i) => (
              <NewsCard key={item.id} item={item} delay={i * 80} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
