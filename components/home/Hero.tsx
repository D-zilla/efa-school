import { Check, FileText, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import HeroCollage from "@/components/home/HeroCollage";
import { site } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="pt-14 pb-[70px]">
      <div className="wrap grid grid-cols-[1.02fr_1fr] max-nav:grid-cols-1 gap-14 items-center">
        <div>
          <Reveal
            as="span"
            className="inline-flex items-center gap-[9px] bg-paper border border-line rounded-full py-[7px] pl-[9px] pr-[15px] font-sans text-[13px] font-semibold text-navy"
          >
            <span className="flex size-[22px] items-center justify-center rounded-full bg-saffron text-white">
              <Check className="size-[13px]" strokeWidth={2.5} aria-hidden />
            </span>
            CBSE Affiliated · Since {site.foundedYear}
          </Reveal>

          <Reveal
            as="h1"
            delay={80}
            className="font-serif text-[58px] max-nav:text-[44px] font-bold text-navy mt-6 leading-[1.03] tracking-[-0.015em]"
          >
            Where every child learns to{" "}
            <span className="hl relative whitespace-nowrap text-saffron-deep">shine</span> brightly
          </Reveal>

          <Reveal
            as="p"
            delay={160}
            className="font-sans text-[18.5px] text-muted mt-[22px] max-w-[52ch] leading-[1.6]"
          >
            A warm, modern learning home in Ramgarh, Kaimur — strong CBSE academics balanced with
            creativity, sport and genuine care for each student.
          </Reveal>

          <Reveal delay={240} className="flex flex-wrap gap-[13px] mt-[30px] items-center">
            <Button href="/admissions" variant="saffron">
              <FileText aria-hidden />
              Apply for Admission
            </Button>
            <Button href="/gallery" variant="ghost">
              <Play aria-hidden />
              Take a tour
            </Button>
          </Reveal>

          <Reveal delay={320} className="flex gap-[26px] mt-[38px]">
            <div>
              <div className="font-serif text-[30px] font-bold text-navy">
                <CountUp target={site.foundedYear} />
              </div>
              <div className="font-sans text-[13.5px] text-muted-2 mt-0.5">Established</div>
            </div>
            <div>
              <div className="font-serif text-[30px] font-bold text-navy">CBSE</div>
              <div className="font-sans text-[13.5px] text-muted-2 mt-0.5">Affiliated</div>
            </div>
            <div>
              <div className="font-serif text-[30px] font-bold text-navy">
                <CountUp target={12} suffix="+" />
              </div>
              <div className="font-sans text-[13.5px] text-muted-2 mt-0.5">Activities</div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={160}>
          <HeroCollage />
        </Reveal>
      </div>
    </section>
  );
}
