import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";

const features = [
  {
    title: "Caring, qualified teachers",
    sub: "Mentors who guide both learning and character.",
  },
  {
    title: "Safe, well-equipped campus",
    sub: "Bright classrooms, library, labs and play areas.",
  },
  {
    title: "Whole-child development",
    sub: "Academics, arts, sport and values, together.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-paper py-[88px] max-nav:py-16">
      <div className="wrap grid grid-cols-[1fr_1.05fr] max-nav:grid-cols-1 gap-[60px] items-center">
        <Reveal variant="scale">
          <Photo
            src="/images/mentoring.jpg"
            alt="A teacher mentoring students at E.F.A. Public School"
            sizes="(max-width: 900px) 100vw, 45vw"
            className="h-[480px] max-nav:h-[360px] rounded-[24px] border-[5px] border-white shadow-md"
          />
        </Reveal>
        <Reveal delay={120}>
          <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
            About EFA
          </div>
          <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
            A school that feels like a second home
          </h2>
          <p className="font-sans text-[17px] text-muted mt-[22px]">
            E.F.A. Public School is committed to nurturing the inherent potential and talent of each
            child and creating lifelong learners who will be tomorrow&rsquo;s leaders. With parents as
            our partners, we aspire to create global citizens who are innovative and have a strong
            sense of ethical values.
          </p>
          <div className="mt-[26px] flex flex-col gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex gap-3.5 items-start">
                <span className="flex-none flex size-7 items-center justify-center rounded-full bg-green text-white mt-px">
                  <Check className="size-[15px]" strokeWidth={3} aria-hidden />
                </span>
                <div>
                  <b className="font-sans text-[16px] text-ink">{f.title}</b>
                  <br />
                  <span className="font-sans text-[14.5px] text-muted-2">{f.sub}</span>
                </div>
              </div>
            ))}
          </div>
          <Button href="/about" variant="primary" className="mt-7">
            Read our story
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
