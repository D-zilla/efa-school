import Link from "next/link";
import { ArrowRight, CalendarDays, FileCheck, IndianRupee } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import type { LucideIcon } from "lucide-react";

type Card = {
  icon: LucideIcon;
  title: string;
  body: string;
  go: string;
  href: string;
  delay: number;
};

const cards: Card[] = [
  {
    icon: FileCheck,
    title: "Admissions",
    body: "See the process, eligibility and submit an online enquiry in minutes.",
    go: "Apply now",
    href: "/admissions",
    delay: 0,
  },
  {
    icon: IndianRupee,
    title: "Fee Structure",
    body: "Transparent, class-wise fees with sibling concessions and easy payment terms.",
    go: "View fees",
    href: "/fees",
    delay: 100,
  },
  {
    icon: CalendarDays,
    title: "News & Events",
    body: "Stay up to date with notices, the school calendar, results and celebrations.",
    go: "See what's on",
    href: "/news",
    delay: 200,
  },
];

export default function QuickLinks() {
  return (
    <section id="admissions" className="py-[88px] max-nav:py-16">
      <div className="wrap">
        <SectionHeader eyebrow="Quick Links" title="Everything parents need, one tap away" />
        <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-5 mt-[46px]">
          {cards.map(({ icon: Icon, title, body, go, href, delay }) => (
            <Reveal
              key={title}
              as="article"
              delay={delay}
              className="group relative overflow-hidden rounded-[20px] p-[30px] border border-line bg-white shadow-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-md"
            >
              {/* stretched link — makes the whole card clickable */}
              <Link href={href} className="absolute inset-0 z-10" aria-label={`${title}: ${go}`} />
              <span className="flex size-[54px] items-center justify-center rounded-[16px] text-saffron-deep mb-[18px] -ml-2">
                <Icon className="size-[27px]" strokeWidth={2} aria-hidden />
              </span>
              <h3 className="font-serif text-[22px] text-navy">{title}</h3>
              <p className="font-sans text-[15px] text-muted mt-[9px]">{body}</p>
              <span className="inline-flex items-center gap-[7px] font-sans font-bold text-[14.5px] text-saffron-deep mt-4">
                {go}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
