import type { Metadata } from "next";
import { Eye, Heart, Layers, Shield, Target } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import Placeholder from "@/components/ui/Placeholder";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "E.F.A. Public School was founded in March 2012 to bring quality, values-based CBSE education to the families of Kaimur, Bihar. Read our story, mission, vision and meet our team.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About E.F.A. Public School",
    description:
      "A trusted, CBSE-affiliated school in Ramgarh, Kaimur — built on care, character and a genuine love of learning since 2012.",
    images: [{ url: "/images/campus-building.jpg" }],
  },
};

const values = [
  {
    icon: Heart,
    bg: "var(--color-magenta)",
    title: "Care",
    body: "Every child is known, supported and safe. Kindness sits at the heart of everything we do.",
    delay: 0,
  },
  {
    icon: Layers,
    bg: "var(--color-sky)",
    title: "Excellence",
    body: "High expectations, strong fundamentals and steady guidance toward each student's best.",
    delay: 80,
  },
  {
    icon: Shield,
    bg: "var(--color-green)",
    title: "Integrity",
    body: "Honesty, respect and responsibility — the character that lasts well beyond school.",
    delay: 160,
  },
];

const timeline = [
  { dot: "★", year: "2012", body: "E.F.A. Public School is founded in Ramgarh, Kaimur." },
  { dot: "✓", year: "CBSE", body: `Affiliated with CBSE (No. ${site.affiliation.number}), recognised & trusted.` },
  { dot: "＋", year: "Growth", body: "Smart classrooms, library and labs added across the campus." },
  { dot: "♥", year: "Today", body: "A trusted school home for hundreds of Kaimur families." },
];

const faculty = [
  {
    name: "Chandan Tiwari",
    role: "Principal",
    sub: "Administration",
    img: { src: "/images/principal.jpg", alt: "Chandan Tiwari, Principal of E.F.A. Public School" },
  },
  {
    name: "Jayashree Prakash",
    role: "Vice Principal · Head of Academics",
    sub: "Science Dept.",
    img: { src: "/images/vice-principal.jpg", alt: "Jayashree Prakash, Vice Principal of E.F.A. Public School" },
  },
  {
    name: "Anurag Singh",
    role: "Director",
    sub: "E.F.A. Trust",
    img: { src: "/images/director.jpg", alt: "Anurag Singh, Director of E.F.A. Public School" },
  },
  { name: "Amit Kumar", role: "School Manager", sub: "Administration", img: null },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "About Us", item: `${site.url}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="About Us"
        title="About E.F.A. Public School"
        lede="A trusted, CBSE-affiliated school in Ramgarh, Kaimur — built on care, character and a genuine love of learning since 2012."
      />

      {/* intro / our story */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap grid grid-cols-[1.05fr_1fr] max-nav:grid-cols-1 gap-[60px] items-center">
          <Reveal variant="scale">
            <Photo
              src="/images/campus-building.jpg"
              alt="The E.F.A. Public School campus building in Jangalchhera, Ramgarh"
              sizes="(max-width: 900px) 100vw, 50vw"
              className="h-[460px] max-nav:h-[340px] rounded-[24px] border-[5px] border-white shadow-md"
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              Our Story · Education For All
            </div>
            <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
              Rooted in our community, reaching for excellence
            </h2>
            <p className="font-sans text-[17px] text-muted mt-[18px] leading-[1.66]">
              E.F.A. Public School was founded in March 2012 with a vision to provide quality
              education — an educational philosophy centred around student needs, where excellence
              is stressed through individual attention and children are carefully nurtured for
              overall social development.
            </p>
            <p className="font-sans text-[17px] text-muted mt-[18px] leading-[1.66]">
              The school sits on a scenic campus about 2 kilometres from Mahuar village in
              Jangalchhera, enjoying a serene environment free from distractions. It is a secular,
              co-educational school dedicated to the pursuit of excellence — in academics, sports,
              arts and music — where every child&rsquo;s inherent talents are unearthed and fostered.
            </p>
          </Reveal>
        </div>
      </section>

      {/* mission / vision */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="What Drives Us" title="Our mission & vision" align="center" />
          <div className="grid grid-cols-2 max-nav:grid-cols-1 gap-6 mt-12">
            <Reveal className="relative overflow-hidden rounded-[22px] bg-navy p-[38px] max-sm:p-7 text-white">
              <span className="flex size-[54px] items-center justify-center rounded-[15px] bg-white/16 mb-5">
                <Target className="size-[27px] text-white" aria-hidden />
              </span>
              <h3 className="font-serif text-[25px] text-white">Our Mission</h3>
              <p className="font-sans text-[15.5px] text-[#c8d0e8] mt-3 leading-[1.6]">
                To provide quality education in a happy learning environment focusing on all-round
                personal development, using global-standard scientific pedagogy — creating educated,
                ethical and capable individuals with the ability to build a better society and a
                progressive nation.
              </p>
            </Reveal>
            <Reveal
              delay={100}
              className="relative overflow-hidden rounded-[22px] p-[38px] max-sm:p-7 text-white"
              style={{ background: "linear-gradient(135deg, var(--color-saffron), var(--color-saffron-deep))" }}
            >
              <span className="flex size-[54px] items-center justify-center rounded-[15px] bg-white/16 mb-5">
                <Eye className="size-[27px] text-white" aria-hidden />
              </span>
              <h3 className="font-serif text-[25px] text-white">Our Vision</h3>
              <p className="font-sans text-[15.5px] text-[#fff3e2] mt-3 leading-[1.6]">
                To prepare our children for life — broadening their horizons, deepening their
                thoughts, and helping them make goodness, honesty, humility and discipline an
                integral part of their being, so they face adversity without fear, treat everyone as
                equal and rise above discrimination of any kind.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* principal's desk */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap grid grid-cols-[0.85fr_1.15fr] max-nav:grid-cols-1 gap-[54px] items-center">
          <Reveal variant="scale">
            <Photo
              src="/images/principal.jpg"
              alt="Chandan Tiwari, Principal of E.F.A. Public School"
              sizes="(max-width: 900px) 100vw, 40vw"
              className="h-[440px] max-nav:h-[380px] rounded-[24px] border-[5px] border-white shadow-md"
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              From the Principal&rsquo;s Desk
            </div>
            <blockquote className="font-serif italic text-[24px] max-nav:text-[21px] text-navy leading-[1.5] mt-[18px]">
              &ldquo;Every child is special and needs an open learning atmosphere, where he or she
              is allowed to think, express and question without fear.&rdquo;
            </blockquote>
            <p className="font-sans text-[16px] text-muted mt-[18px] leading-[1.66]">
              At E.F.A., learning is collaborative, inquisitive, open and innovative — children are
              encouraged to think beyond the set walls. We prepare our children for life with ample
              opportunities to learn problem-solving with empathy at the base of their decisions,
              and we work to build a productive partnership with our parents and stakeholders. We
              are committed to keep sharpening our tools to provide quality education to our
              children.
            </p>
            <div className="mt-[22px] font-sans">
              <div className="font-bold text-ink text-[17px]">— Chandan Tiwari, Principal</div>
              <div className="text-muted-2 text-[14px] mt-0.5">E.F.A. Public School, Ramgarh</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="Our Values" title="The principles we live by" align="center" />
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-12">
            {values.map(({ icon: Icon, bg, title, body, delay }) => (
              <Reveal
                key={title}
                delay={delay}
                className="p-8 rounded-[20px] bg-white border border-line shadow-sm"
              >
                <span
                  className="flex size-[50px] items-center justify-center rounded-[14px] text-white mb-[18px]"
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

      {/* timeline */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="Our Journey" title="Growing, year after year" align="center" />
          <div className="relative grid grid-cols-4 max-nav:grid-cols-2 max-nav:gap-y-10 mt-[50px]">
            <div
              aria-hidden
              className="absolute top-[23px] left-[8%] right-[8%] h-0.5 bg-line-2 max-nav:hidden"
            />
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80} className="relative text-center px-3.5">
                <div className="relative z-[2] mx-auto mb-[18px] flex size-[46px] items-center justify-center rounded-full bg-white border-2 border-saffron text-saffron-deep font-serif font-bold">
                  {t.dot}
                </div>
                <div className="font-serif text-[22px] font-bold text-navy">{t.year}</div>
                <p className="font-sans text-[14px] text-muted mt-[7px] leading-[1.5]">{t.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* faculty */}
      <section id="faculty" className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader
            eyebrow="Our People"
            title="Caring, qualified teachers"
            sub="Led by a dedicated team — with department heads for English, Hindi, Science, Mathematics, Social Studies, Technology, Athletics and Special Education."
            align="center"
          />
          <div className="grid grid-cols-4 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-5 mt-12">
            {faculty.map((f, i) => (
              <Reveal
                key={f.name}
                delay={i * 80}
                className="rounded-[20px] overflow-hidden bg-white border border-line shadow-sm transition-transform duration-150 hover:-translate-y-1"
              >
                {f.img ? (
                  <Photo
                    src={f.img.src}
                    alt={f.img.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw"
                    className="h-[230px]"
                    imgClassName="object-top"
                  />
                ) : (
                  <Placeholder label={`${f.name} — photo`} className="h-[230px]" />
                )}
                <div className="p-5">
                  <h4 className="font-serif text-[18px] text-navy">{f.name}</h4>
                  <div className="font-sans text-[13.5px] font-semibold text-saffron-deep mt-1">
                    {f.role}
                  </div>
                  <div className="font-sans text-[13px] text-muted-2 mt-2">{f.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come and see EFA for yourself"
        sub="We'd love to show you around the campus and answer your questions."
        primaryLabel="Apply for Admission"
        secondaryLabel="Plan a visit"
        secondaryHref="/contact"
      />
    </>
  );
}
