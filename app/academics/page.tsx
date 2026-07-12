import type { Metadata } from "next";
import {
  BookOpen,
  Calculator,
  Compass,
  FlaskConical,
  Globe2,
  HeartHandshake,
  Laptop,
  Lightbulb,
  Monitor,
  Music,
  Palette,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "CBSE curriculum from Pre-Primary to Class X at E.F.A. Public School, Ramgarh — activity-based learning, small classes, smart classrooms, student counselling, life skills and career guidance.",
  alternates: { canonical: "/academics" },
  openGraph: {
    title: "Academics at E.F.A. Public School",
    description:
      "A clear path from first steps to Board years — CBSE academics with individual attention at every stage.",
    images: [{ url: "/images/classroom-teaching.jpg" }],
  },
};

const pills = [
  { label: "CBSE Affiliated", color: "var(--color-saffron)" },
  { label: "Activity-based learning", color: "var(--color-green)" },
  { label: "Continuous assessment", color: "var(--color-sky)" },
  { label: "Small class sizes", color: "var(--color-magenta)" },
];

const stages = [
  {
    tag: "Foundational",
    tagBg: "var(--color-magenta)",
    title: "Pre-Primary",
    age: "Nursery · LKG · UKG",
    body: "Joyful, play-led learning that builds language, early numbers, motor skills and social confidence — a happy first step into school life.",
    img: { src: "/images/kids-football.jpg", alt: "Pre-primary children playing outdoors at EFA" },
    delay: 0,
  },
  {
    tag: "Preparatory",
    tagBg: "var(--color-green)",
    title: "Classes I–V",
    age: "Ages 6–11",
    body: "Strong literacy and numeracy, curiosity about the world, and the study habits that set children up for everything that follows.",
    img: { src: "/images/child-writing.jpg", alt: "A primary student practising writing" },
    delay: 80,
  },
  {
    tag: "Middle",
    tagBg: "var(--color-sky)",
    title: "Classes VI–VIII",
    age: "Ages 11–14",
    body: "Deeper concepts across science, mathematics, social studies and languages, with growing independence and critical thinking.",
    img: { src: "/images/smart-class.jpg", alt: "Middle-school students in a technology-enabled classroom" },
    delay: 120,
  },
  {
    tag: "Secondary",
    tagBg: "var(--color-saffron-deep)",
    title: "Classes IX–X",
    age: "CBSE Board",
    body: "Focused Board preparation with regular practice, mentoring and guidance — building both competence and calm confidence for exams.",
    img: { src: "/images/board-teaching.jpg", alt: "Board-class teaching at EFA" },
    delay: 160,
  },
];

const subjects = [
  { icon: BookOpen, bg: "var(--color-sky)", title: "Languages", sub: "English & Hindi" },
  { icon: FlaskConical, bg: "var(--color-green)", title: "Sciences", sub: "Physics · Chem · Bio" },
  { icon: Calculator, bg: "var(--color-saffron-deep)", title: "Mathematics", sub: "Number to reasoning" },
  { icon: Globe2, bg: "var(--color-magenta)", title: "Social Studies", sub: "History · Geo · Civics" },
  { icon: Monitor, bg: "var(--color-navy)", title: "Computers", sub: "Digital literacy" },
  { icon: Palette, bg: "var(--color-red)", title: "Art & Craft", sub: "Creative expression" },
  { icon: Music, bg: "var(--color-orange)", title: "Music", sub: "Vocal & rhythm" },
  { icon: Trophy, bg: "var(--color-sky)", title: "Physical Ed.", sub: "Sport & fitness" },
];

const approach = [
  {
    num: "01",
    title: "Understand, don't memorise",
    body: "Concepts are taught through questions, examples and hands-on activity — interactive learning instead of routine learning — so learning sticks.",
  },
  {
    num: "02",
    title: "Know every child",
    body: "Small class sizes and individual counselling let teachers spot who needs a nudge and who's ready to be stretched.",
  },
  {
    num: "03",
    title: "Learn beyond the desk",
    body: "A well-conceived house system, clubs, sport, arts and music build teamwork, confidence and character.",
  },
];

const beyond = [
  {
    icon: Laptop,
    bg: "var(--color-sky)",
    title: "Modern Technology",
    sub: "Smart classes, computer lab, e-library, video & audio conferencing",
  },
  {
    icon: Sparkles,
    bg: "var(--color-magenta)",
    title: "Clubs & Competitions",
    sub: "Quiz, Debate, Science & Nature clubs; elocution, writing, art, music, dance",
  },
  {
    icon: Trophy,
    bg: "var(--color-green)",
    title: "Physical Education",
    sub: "Qualified PE teachers and a wide variety of sports",
  },
  {
    icon: HeartHandshake,
    bg: "var(--color-saffron-deep)",
    title: "Community Service",
    sub: "Educational and health camps in and around the school",
  },
  {
    icon: ShieldCheck,
    bg: "var(--color-navy)",
    title: "Safety & Security",
    sub: "The safety of students is EFA's utmost priority",
  },
  {
    icon: Users,
    bg: "var(--color-orange)",
    title: "Values & Beliefs",
    sub: "Every individual is valued and respected equally, without discrimination",
  },
];

const care = [
  {
    icon: Users,
    bg: "var(--color-sky)",
    title: "Student Counselling",
    body: "A caring, inclusive environment with individual and group counselling — helping children cope with academic challenges, learning difficulties, emotions and peer-group dynamics.",
  },
  {
    icon: Lightbulb,
    bg: "var(--color-green)",
    title: "Life Skills Education",
    body: "Integral to every grade — building identity, managing emotions, developing relationships, creative and critical thinking, and the resilience for everyday life.",
  },
  {
    icon: Compass,
    bg: "var(--color-saffron-deep)",
    title: "Career Counselling",
    body: "Internal mentors and external experts help students choose the right subjects, with insight gained through industry visits and interactions with leaders and educators.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Academics", item: `${site.url}/academics` },
  ],
};

export default function AcademicsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Academics"
        title="A clear path from first steps to Board years"
        lede="A nationally recognised CBSE curriculum, delivered by caring teachers — with the right balance of rigour, discovery and individual attention at every stage."
      />

      {/* intro */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap grid grid-cols-2 max-nav:grid-cols-1 gap-14 items-center">
          <Reveal>
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              The CBSE Advantage
            </div>
            <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
              Learning that builds strong foundations
            </h2>
            <p className="font-sans text-[17px] text-muted mt-[18px] leading-[1.66]">
              Our curriculum follows the Central Board of Secondary Education (CBSE) framework —
              future-ready, nationally portable and respected across India. Structured, modular
              programmes create a continuous learning process and deep understanding of every
              subject, taught through activity, questioning and real understanding — never rote
              learning.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-6">
              {pills.map((p) => (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-2 font-sans font-semibold text-[14px] text-navy bg-white border border-line rounded-full px-4 py-[9px]"
                >
                  <i aria-hidden className="size-2 rounded-full" style={{ background: p.color }} />
                  {p.label}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal variant="scale" delay={120}>
            <Photo
              src="/images/classroom-teaching.jpg"
              alt="Students in class at E.F.A. Public School"
              sizes="(max-width: 900px) 100vw, 50vw"
              className="h-[420px] max-nav:h-[320px] rounded-[24px] border-[5px] border-white shadow-md"
            />
          </Reveal>
        </div>
      </section>

      {/* stages */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="Our Stages" title="Four stages, one continuous journey" align="center" />
          <div className="grid grid-cols-2 max-nav:grid-cols-1 gap-6 mt-12">
            {stages.map((s) => (
              <Reveal
                key={s.title}
                as="article"
                delay={s.delay}
                className="grid grid-cols-[0.8fr_1.2fr] max-sm:grid-cols-1 rounded-[22px] overflow-hidden bg-white border border-line shadow-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
              >
                <Photo
                  src={s.img.src}
                  alt={s.img.alt}
                  sizes="(max-width: 640px) 100vw, 20vw"
                  className="h-full min-h-[200px] max-sm:min-h-[160px]"
                />
                <div className="p-7">
                  <span
                    className="inline-block font-sans font-bold text-[11.5px] tracking-[0.07em] uppercase text-white px-3 py-1 rounded-full"
                    style={{ background: s.tagBg }}
                  >
                    {s.tag}
                  </span>
                  <h3 className="font-serif text-[23px] text-navy mt-3">{s.title}</h3>
                  <div className="font-sans text-[13px] font-semibold text-muted-2 mt-1">{s.age}</div>
                  <p className="font-sans text-[14.5px] text-muted mt-[11px] leading-[1.6]">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* subjects */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="What We Teach" title="A broad, balanced curriculum" align="center" />
          <div className="grid grid-cols-4 max-nav:grid-cols-2 gap-[18px] mt-12">
            {subjects.map(({ icon: Icon, bg, title, sub }, i) => (
              <Reveal
                key={title}
                delay={(i % 4) * 60}
                className="p-[26px] rounded-[18px] bg-white border border-line shadow-sm text-center transition-transform duration-150 hover:-translate-y-1"
              >
                <span
                  className="mx-auto mb-[15px] flex size-[50px] items-center justify-center rounded-[14px] text-white"
                  style={{ background: bg }}
                >
                  <Icon className="size-[25px]" aria-hidden />
                </span>
                <h4 className="font-serif text-[18px] text-navy">{title}</h4>
                <p className="font-sans text-[13px] text-muted-2 mt-1.5">{sub}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* approach */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="How We Teach" title="Our approach to the classroom" align="center" />
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-12">
            {approach.map((a, i) => (
              <Reveal key={a.num} delay={i * 100} className="p-8 rounded-[20px] bg-white border border-line shadow-sm">
                <div className="font-serif text-[40px] font-bold text-gold leading-none">{a.num}</div>
                <h4 className="font-serif text-[20px] text-navy mt-3">{a.title}</h4>
                <p className="font-sans text-[14.5px] text-muted mt-[9px] leading-[1.6]">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* beyond the classroom (from the school's academics programme) */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader
            eyebrow="Beyond The Classroom"
            title="Education for the whole child"
            sub="Physical, intellectual and emotional development — through technology, clubs, sport and service."
            align="center"
          />
          <div className="grid grid-cols-3 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[18px] mt-12">
            {beyond.map(({ icon: Icon, bg, title, sub }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 60}
                className="p-[26px] rounded-[18px] bg-white border border-line shadow-sm transition-transform duration-150 hover:-translate-y-1"
              >
                <span
                  className="mb-[15px] flex size-[50px] items-center justify-center rounded-[14px] text-white"
                  style={{ background: bg }}
                >
                  <Icon className="size-[25px]" aria-hidden />
                </span>
                <h4 className="font-serif text-[18px] text-navy">{title}</h4>
                <p className="font-sans text-[13.5px] text-muted mt-1.5 leading-[1.55]">{sub}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* student care */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader
            eyebrow="Student Care"
            title="Support for every stage of growing up"
            align="center"
          />
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-12">
            {care.map(({ icon: Icon, bg, title, body }, i) => (
              <Reveal key={title} delay={i * 100} className="p-8 rounded-[20px] bg-white border border-line shadow-sm">
                <span
                  className="mb-[18px] flex size-[50px] items-center justify-center rounded-[14px] text-white"
                  style={{ background: bg }}
                >
                  <Icon className="size-[25px]" aria-hidden />
                </span>
                <h4 className="font-serif text-[21px] text-navy">{title}</h4>
                <p className="font-sans text-[14.5px] text-muted mt-[9px] leading-[1.6]">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Curious about a particular class?"
        sub="Talk to us about your child's stage and what their year at EFA would look like."
        primaryLabel="Apply for Admission"
        secondaryLabel="Ask a question"
        secondaryHref="/contact"
      />
    </>
  );
}
