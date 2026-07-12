import type { Metadata } from "next";
import { CalendarDays, Clock, FileText, MapPin, PenLine } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import NewsPageContent from "@/components/news/NewsPageContent";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { getAllNews, getUpcomingEvents, categoryLabel } from "@/lib/news";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Notices, celebrations, results and events at E.F.A. Public School, Ramgarh (Kaimur) — admissions announcements, achievements, sports wins and the school calendar.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News & Events | E.F.A. Public School",
    description: "Everything happening around the EFA campus — all in one place.",
    images: [{ url: "/images/annual-day-dance.jpg" }],
  },
};

const eventBadge: Record<string, string> = {
  event: "bg-sky/14 text-sky",
  sports: "bg-green/14 text-green",
  notice: "bg-saffron/16 text-saffron-deep",
  admissions: "bg-magenta/12 text-magenta",
  achievement: "bg-green/14 text-green",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "News & Events", item: `${site.url}/news` },
  ],
};

export default async function NewsPage() {
  const [items, events] = await Promise.all([getAllNews(), getUpcomingEvents()]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="News & Events"
        title="News & Events"
        lede="Notices, celebrations, results and everything happening around the EFA campus — all in one place."
      />

      {/* featured */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <Reveal className="grid grid-cols-[1.3fr_1fr] max-nav:grid-cols-1 bg-white border border-line rounded-[24px] overflow-hidden shadow-md">
            <Photo
              src="/images/students-group.jpg"
              alt="Students of E.F.A. Public School on campus"
              sizes="(max-width: 900px) 100vw, 55vw"
              className="min-h-[340px] max-nav:min-h-[240px]"
            />
            <div className="p-11 max-sm:p-6 flex flex-col justify-center">
              <span className="inline-flex items-center gap-[7px] font-sans font-bold text-[11.5px] tracking-[0.07em] uppercase text-magenta">
                <i aria-hidden className="size-2 rounded-full bg-magenta" />
                Announcement
              </span>
              <h2 className="font-serif text-[32px] max-sm:text-[26px] text-navy mt-3.5 leading-[1.1]">
                Admissions are now open
              </h2>
              <p className="font-sans text-[16px] text-muted mt-3.5 leading-[1.65]">
                Enquiries are being accepted for all classes from Nursery to Class X. Seats per
                section are limited to protect the individual attention every child receives — we
                encourage families to enquire early.
              </p>
              <div className="flex gap-[18px] font-sans text-[13.5px] text-muted-2 mt-[18px]">
                <span className="flex items-center gap-[7px]">
                  <CalendarDays className="size-[15px] text-saffron-deep" aria-hidden />
                  Posted recently
                </span>
                <span className="flex items-center gap-[7px]">
                  <PenLine className="size-[15px] text-saffron-deep" aria-hidden />
                  Office Notice
                </span>
              </div>
              <Button href="/admissions" variant="saffron" className="mt-6 self-start">
                <FileText aria-hidden />
                Enquire now
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* latest news + tabs */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="Latest Updates" title="News from campus" align="center" />
          <NewsPageContent items={items} />
        </div>
      </section>

      {/* school events */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="Mark Your Calendar" title="School events" align="center" />
          <div className="bg-white border border-line rounded-[22px] shadow-sm overflow-hidden mt-11">
            {events.map((ev, i) => (
              <Reveal
                key={ev.id}
                delay={i * 60}
                className="flex max-sm:flex-wrap gap-[22px] px-[30px] max-sm:px-5 py-6 border-b border-line last:border-b-0 items-center transition-colors duration-150 hover:bg-paper"
              >
                <div className="flex-none w-[74px] text-center bg-paper-2 rounded-[14px] py-3">
                  <div className="font-serif text-[26px] font-bold text-navy leading-none">{ev.day}</div>
                  <div className="font-sans text-[11px] font-bold tracking-[0.1em] uppercase text-saffron-deep mt-1">
                    {ev.month}
                  </div>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[18px] text-ink">{ev.title}</h4>
                  <p className="font-sans text-[14px] text-muted-2 mt-[5px] flex gap-4 flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5 text-saffron-deep" aria-hidden />
                      {ev.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-saffron-deep" aria-hidden />
                      {ev.place}
                    </span>
                  </p>
                </div>
                <span
                  className={`ml-auto max-sm:ml-0 flex-none font-sans font-bold text-[11.5px] tracking-[0.05em] uppercase px-[13px] py-1.5 rounded-full ${eventBadge[ev.category]}`}
                >
                  {categoryLabel[ev.category]}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Never miss an update"
        sub="Follow along and reach out anytime — we love keeping our families in the loop."
        primaryLabel="Contact the school"
        primaryHref="/contact"
        secondaryLabel="Back to home"
        secondaryHref="/"
      />
    </>
  );
}
