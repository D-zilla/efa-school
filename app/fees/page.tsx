import type { Metadata } from "next";
import {
  BookOpen,
  CreditCard,
  GraduationCap,
  Heart,
  Info,
  Layers,
  Smile,
  Check,
} from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { feeTable, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Fee Structure",
  description:
    "Transparent, class-wise fee structure at E.F.A. Public School, Ramgarh (Kaimur) — with sibling concessions and easy monthly, quarterly or annual payment options.",
  alternates: { canonical: "/fees" },
  openGraph: {
    title: "Fee Structure | E.F.A. Public School",
    description: "Clear, fair, published openly — class-wise fees with concessions and flexible payment.",
  },
};

const included = [
  {
    icon: BookOpen,
    bg: "var(--color-sky)",
    title: "Tuition & materials",
    body: "Quality classroom teaching, workbooks and learning resources.",
    delay: 0,
  },
  {
    icon: Smile,
    bg: "var(--color-green)",
    title: "Activities & sport",
    body: "Art, music, games and co-curricular activities through the year.",
    delay: 70,
  },
  {
    icon: GraduationCap,
    bg: "var(--color-magenta)",
    title: "Assessments",
    body: "Regular tests and CBSE-pattern examinations.",
    delay: 140,
  },
  {
    icon: Layers,
    bg: "var(--color-saffron-deep)",
    title: "Smart classrooms",
    body: "Access to digital, tech-enabled learning environments.",
    delay: 210,
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Fee Structure", item: `${site.url}/fees` },
  ],
};

function CheckLi({ children, gold = false }: { children: React.ReactNode; gold?: boolean }) {
  return (
    <li className="flex gap-[11px] items-start font-sans text-[15px]">
      <Check
        className={`size-[18px] flex-none mt-0.5 ${gold ? "text-gold" : "text-white"}`}
        strokeWidth={2.5}
        aria-hidden
      />
      {children}
    </li>
  );
}

export default function FeesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Fee Structure"
        title="Fees, made transparent"
        lede="We believe quality education should be accessible and free of surprises. Here is our class-wise fee structure — clear, fair, and published openly."
      />

      {/* table */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <Reveal className="max-w-[64ch]">
            <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
              Current Session
            </div>
            <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
              Class-wise fee structure
            </h2>
            <p className="font-sans text-[17px] text-muted mt-3.5 leading-[1.66]">
              Amounts are shown in Indian Rupees (₹). For the exact figures for your child&rsquo;s
              class, please contact the school office.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-[42px] bg-white border border-line rounded-[22px] shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-sans min-w-[640px]">
                <thead>
                  <tr>
                    <th className="bg-navy text-white font-bold text-[14px] tracking-[0.02em] text-left px-6 py-[18px]">
                      Class
                    </th>
                    <th className="bg-navy text-white font-bold text-[14px] tracking-[0.02em] text-right px-6 py-[18px]">
                      Admission (one-time)
                    </th>
                    <th className="bg-navy text-white font-bold text-[14px] tracking-[0.02em] text-right px-6 py-[18px]">
                      Annual charges
                    </th>
                    <th className="bg-navy text-white font-bold text-[14px] tracking-[0.02em] text-right px-6 py-[18px]">
                      Tuition (monthly)
                    </th>
                    <th className="bg-navy text-white font-bold text-[14px] tracking-[0.02em] text-right px-6 py-[18px]">
                      Total (year)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {feeTable.map((stage) => (
                    <StageRows key={stage.stage} stage={stage.stage} rows={stage.rows} />
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="flex flex-wrap gap-[22px] mt-[22px] font-sans text-[13.5px] text-muted-2">
            <div>
              <b className="text-ink">Admission fee</b> — paid once at the time of joining
            </div>
            <div>
              <b className="text-ink">Annual charges</b> — cover materials, activities & exams
            </div>
            <div>
              <b className="text-ink">Tuition</b> — billed monthly or term-wise
            </div>
          </Reveal>

          <Reveal className="mt-[34px] bg-paper-2 border border-line rounded-[16px] px-[26px] py-[22px] font-sans text-[14px] text-muted leading-[1.6] flex gap-3.5 items-start">
            <Info className="size-[22px] flex-none text-saffron-deep mt-px" aria-hidden />
            <span>
              The school office will confirm the exact amounts for the current session — please call{" "}
              <a href={site.phone.mainHref} className="font-semibold text-saffron-deep">
                {site.phone.main}
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${site.email.info}`} className="font-semibold text-saffron-deep">
                {site.email.info}
              </a>
              . Fees once paid are non-refundable as per school policy.
            </span>
          </Reveal>
        </div>
      </section>

      {/* what's included */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <SectionHeader eyebrow="Good Value" title="What your fees include" align="center" />
          <div className="grid grid-cols-4 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[18px] mt-12">
            {included.map(({ icon: Icon, bg, title, body, delay }) => (
              <Reveal key={title} delay={delay} className="p-[26px] rounded-[18px] bg-white border border-line shadow-sm">
                <span
                  className="mb-[15px] flex size-[46px] items-center justify-center rounded-[13px] text-white"
                  style={{ background: bg }}
                >
                  <Icon className="size-[23px]" aria-hidden />
                </span>
                <h4 className="font-serif text-[17px] text-navy">{title}</h4>
                <p className="font-sans text-[13.5px] text-muted mt-[7px] leading-[1.55]">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* payment + concessions */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="Flexible & Fair" title="Payment & concessions" align="center" />
          <div className="grid grid-cols-2 max-nav:grid-cols-1 gap-6 mt-12">
            <Reveal className="relative overflow-hidden rounded-[22px] bg-navy p-9 max-sm:p-6 text-white">
              <span className="mb-[18px] flex size-[50px] items-center justify-center rounded-[14px] bg-white/18">
                <CreditCard className="size-[25px] text-white" aria-hidden />
              </span>
              <h3 className="font-serif text-[22px] text-white">Easy payment options</h3>
              <ul className="mt-3.5 flex flex-col gap-[11px] text-[#dfe5f5]">
                <CheckLi gold>Pay monthly, quarterly or for the full year</CheckLi>
                <CheckLi gold>Cash, cheque, UPI &amp; bank transfer accepted</CheckLi>
                <CheckLi gold>Clear receipts for every payment</CheckLi>
              </ul>
            </Reveal>
            <Reveal
              delay={100}
              className="relative overflow-hidden rounded-[22px] p-9 max-sm:p-6 text-white"
              style={{ background: "linear-gradient(135deg,var(--color-saffron),var(--color-saffron-deep))" }}
            >
              <span className="mb-[18px] flex size-[50px] items-center justify-center rounded-[14px] bg-white/18">
                <Heart className="size-[25px] text-white" aria-hidden />
              </span>
              <h3 className="font-serif text-[22px] text-white">Concessions available</h3>
              <ul className="mt-3.5 flex flex-col gap-[11px] text-[#fff7ec]">
                <CheckLi>Sibling concession for families with more than one child</CheckLi>
                <CheckLi>Support considered on a case-by-case basis</CheckLi>
                <CheckLi>Speak to our office to learn more</CheckLi>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions about fees?"
        sub="Our office team is happy to walk you through the full breakdown for your child's class."
        primaryLabel="Start an enquiry"
        secondaryLabel="Call the office"
      />
    </>
  );
}

function StageRows({
  stage,
  rows,
}: {
  stage: string;
  rows: readonly { className: string; admission: string; annual: string; tuition: string; total: string }[];
}) {
  return (
    <>
      <tr>
        <td
          colSpan={5}
          className="bg-paper-2 text-saffron-deep font-sans font-bold text-[11.5px] tracking-[0.08em] uppercase text-left px-6 py-[11px]"
        >
          {stage}
        </td>
      </tr>
      {rows.map((r) => (
        <tr key={r.className} className="odd:bg-white even:bg-paper hover:bg-paper-2 transition-colors">
          <td className="px-6 py-[17px] border-b border-line text-[15px] font-semibold text-navy text-left">
            {r.className}
          </td>
          <td className="px-6 py-[17px] border-b border-line text-[15px] text-ink text-right">{r.admission}</td>
          <td className="px-6 py-[17px] border-b border-line text-[15px] text-ink text-right">{r.annual}</td>
          <td className="px-6 py-[17px] border-b border-line text-[15px] text-ink text-right">{r.tuition}</td>
          <td className="px-6 py-[17px] border-b border-line text-[15px] font-bold text-saffron-deep text-right">
            {r.total}
          </td>
        </tr>
      ))}
    </>
  );
}
