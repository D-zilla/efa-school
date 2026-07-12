import type { Metadata } from "next";
import { FileDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import EnquiryForm from "@/components/forms/EnquiryForm";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions at E.F.A. Public School, Ramgarh (Kaimur) — Nursery to Class X. See the process, eligibility, prospectus and submit an online enquiry. Call +91-8969464191.",
  alternates: { canonical: "/admissions" },
  openGraph: {
    title: "Admissions | E.F.A. Public School",
    description:
      "Seats are limited per section to protect individual attention. Begin your enquiry — it only takes a minute.",
    images: [{ url: "/images/students-group.jpg" }],
  },
};

const steps = [
  {
    n: "1",
    title: "Enquire",
    body: "Fill the short enquiry form below, or call us. For Class 1, a child should be 6 years of age as on September 30 of the academic year.",
  },
  {
    n: "2",
    title: "Visit & meet",
    body: "Tour the campus, meet our teachers and schedule a trial class if needed — all your questions answered.",
  },
  {
    n: "3",
    title: "Experience a day",
    body: "Schedule a day at school so your child can experience school life at E.F.A. before you decide.",
  },
  {
    n: "4",
    title: "Confirm seat",
    body: "Complete the admission form with the required documents, pay the admission fee — and welcome to the EFA family!",
  },
];

const faqs = [
  {
    q: "When does the admission season open?",
    a: "Enquiries for the new session are open now. Seats per section are limited, so we encourage families to enquire early.",
  },
  {
    q: "What is the age requirement?",
    a: "For Class 1, a child should be 6 years of age as on September 30 of the academic year in which the parents are applying. We'll guide you on other classes during your visit.",
  },
  {
    q: "What documents are required?",
    a: "Typically the child's birth certificate, recent photographs, the previous school's transfer/report card (for Class II and above), and parent ID proof. We'll share the exact list during your visit.",
  },
  {
    q: "Is there an entrance test?",
    a: "For younger classes admission is interaction-based. For higher classes there may be a simple assessment to understand your child's current level — there's nothing to worry about.",
  },
  {
    q: "Do you offer sibling concessions?",
    a: "Yes. We offer concessions for siblings and flexible, term-wise payment options. Please ask us for details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Admissions", item: `${site.url}/admissions` },
  ],
};

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Admissions"
        title="Admissions are open"
        lede="We keep seats limited per section to protect the individual attention every child deserves. Begin your enquiry below — it only takes a minute."
      />

      {/* process */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="How It Works" title="Four simple steps to join EFA" align="center" />
          <div className="grid grid-cols-4 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-5 mt-12">
            {steps.map((s, i) => (
              <Reveal
                key={s.n}
                delay={i * 80}
                className="relative p-[30px] rounded-[20px] bg-white border border-line shadow-sm"
              >
                <div className="mb-[18px] flex size-11 items-center justify-center rounded-[13px] bg-navy text-gold font-serif font-bold text-[20px]">
                  {s.n}
                </div>
                <h4 className="font-serif text-[19px] text-navy">{s.title}</h4>
                <p className="font-sans text-[14px] text-muted mt-[9px] leading-[1.6]">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* enquiry */}
      <section id="enquiry" className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap grid grid-cols-[1fr_1.15fr] max-nav:grid-cols-1 gap-[50px] items-start">
          <Reveal>
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              Start Here
            </div>
            <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
              Admission enquiry
            </h2>
            <p className="font-sans text-[16px] text-muted mt-4 leading-[1.66]">
              E.F.A. Public School is dedicated to fulfilling every child&rsquo;s educational and
              developmental needs in a safe and caring environment. Tell us a little about your
              child and we&rsquo;ll be in touch to guide you through the next steps.
            </p>
            <div className="mt-6 bg-white border border-line rounded-[18px] p-6 shadow-sm">
              <div className="flex gap-[13px] items-start py-[13px] pt-0 border-b border-line">
                <span className="flex-none flex size-10 items-center justify-center rounded-[11px] bg-paper-2 text-saffron-deep">
                  <Phone className="size-5" aria-hidden />
                </span>
                <div>
                  <a href={site.phone.admissionsHref} className="block font-sans text-[15px] font-bold text-ink hover:text-saffron-deep">
                    {site.phone.admissions}
                  </a>
                  <span className="font-sans text-[13.5px] text-muted-2">Admissions · Mon–Sat, 8am–2pm</span>
                </div>
              </div>
              <div className="flex gap-[13px] items-start py-[13px] border-b border-line">
                <span className="flex-none flex size-10 items-center justify-center rounded-[11px] bg-paper-2 text-saffron-deep">
                  <Mail className="size-5" aria-hidden />
                </span>
                <div>
                  <a href={`mailto:${site.email.info}`} className="block font-sans text-[15px] font-bold text-ink hover:text-saffron-deep">
                    {site.email.info}
                  </a>
                  <span className="font-sans text-[13.5px] text-muted-2">We reply within a day</span>
                </div>
              </div>
              <div className="flex gap-[13px] items-start py-[13px] border-b border-line">
                <span className="flex-none flex size-10 items-center justify-center rounded-[11px] bg-paper-2 text-saffron-deep">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <b className="block font-sans text-[15px] text-ink">Jangalchhera, Mahuar, Ramgarh</b>
                  <span className="font-sans text-[13.5px] text-muted-2">Kaimur (Bhabua), Bihar — 821110</span>
                </div>
              </div>
              <div className="flex gap-[13px] items-start pt-[13px]">
                <span className="flex-none flex size-10 items-center justify-center rounded-[11px] bg-paper-2 text-saffron-deep">
                  <FileDown className="size-5" aria-hidden />
                </span>
                <div>
                  <a
                    href="/documents/prospectus.pdf"
                    target="_blank"
                    rel="noopener"
                    className="block font-sans text-[15px] font-bold text-ink hover:text-saffron-deep"
                  >
                    School Prospectus
                  </a>
                  <span className="font-sans text-[13.5px] text-muted-2">Download PDF</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="bg-white border border-line rounded-[24px] shadow-md overflow-hidden">
            <div className="bg-navy text-white px-8 py-[26px]">
              <h3 className="font-serif text-[23px] text-white">Enquiry form</h3>
              <p className="font-sans text-[14px] text-[#c5cde6] mt-1.5">
                Fields marked <span className="text-gold">*</span> are required.
              </p>
            </div>
            <div className="p-8 max-sm:p-5">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* alt options */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="Prefer To Talk?" title="Reach us your way" align="center" />
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[18px] mt-[46px]">
            <Reveal
              as="a"
              {...{ href: site.phone.whatsappHref, target: "_blank", rel: "noopener" }}
              className="flex items-center gap-4 p-[26px] rounded-[18px] text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
              style={{ background: "linear-gradient(135deg,#16a866,var(--color-green))" }}
            >
              <span className="flex-none flex size-[50px] items-center justify-center rounded-[14px] bg-white/20">
                <MessageCircle className="size-[25px]" aria-hidden />
              </span>
              <span>
                <span className="block font-serif font-bold text-[18px] leading-[1.1]">WhatsApp us</span>
                <span className="block font-sans text-[13px] text-white/85 mt-1">Quick replies, any question</span>
              </span>
            </Reveal>
            <Reveal
              as="a"
              delay={100}
              {...{ href: site.phone.mainHref }}
              className="flex items-center gap-4 p-[26px] rounded-[18px] text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
              style={{ background: "linear-gradient(135deg,var(--color-navy-600),var(--color-navy))" }}
            >
              <span className="flex-none flex size-[50px] items-center justify-center rounded-[14px] bg-white/20">
                <Phone className="size-[25px]" aria-hidden />
              </span>
              <span>
                <span className="block font-serif font-bold text-[18px] leading-[1.1]">Call the school</span>
                <span className="block font-sans text-[13px] text-white/85 mt-1">{site.phone.main}</span>
              </span>
            </Reveal>
            <Reveal
              as="a"
              delay={200}
              {...{ href: "/contact" }}
              className="flex items-center gap-4 p-[26px] rounded-[18px] text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
              style={{ background: "linear-gradient(135deg,var(--color-saffron),var(--color-saffron-deep))" }}
            >
              <span className="flex-none flex size-[50px] items-center justify-center rounded-[14px] bg-white/20">
                <MapPin className="size-[25px]" aria-hidden />
              </span>
              <span>
                <span className="block font-serif font-bold text-[18px] leading-[1.1]">Visit us</span>
                <span className="block font-sans text-[13px] text-white/85 mt-1">Directions & campus tour</span>
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="Good To Know" title="Admission FAQs" align="center" />
          <div className="max-w-[820px] mx-auto mt-[46px]">
            {faqs.map((f, i) => (
              <Reveal
                key={f.q}
                as="details"
                delay={i * 60}
                {...(i === 0 ? { open: true } : {})}
                className="group bg-white border border-line rounded-[16px] mb-3.5 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-sans font-bold text-[16.5px] text-navy [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex-none flex size-[26px] items-center justify-center rounded-full bg-paper-2 text-saffron-deep text-[20px] transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-[22px] font-sans text-[15px] text-muted leading-[1.65]">{f.a}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to join the EFA family?"
        sub="Start your enquiry today — limited seats per section."
        secondaryHref={site.phone.admissionsHref}
      />
    </>
  );
}
