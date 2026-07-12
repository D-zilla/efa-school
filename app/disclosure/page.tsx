import type { Metadata } from "next";
import { FileText } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { disclosureDocs, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mandatory Disclosure",
  description:
    "CBSE mandatory public disclosure documents of E.F.A. Public School, Ramgarh (Kaimur) — affiliation letter, recognition certificate, safety certificates, SMC, PTA and academic calendar.",
  alternates: { canonical: "/disclosure" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Mandatory Disclosure", item: `${site.url}/disclosure` },
  ],
};

const groups = [...new Set(disclosureDocs.map((d) => d.group))];

export default function DisclosurePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Mandatory Disclosure"
        title="Mandatory Public Disclosure"
        lede="Key documents and information about the school, published as required by CBSE — affiliation, recognition, safety and committee records."
      />

      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader
            eyebrow="Documents & Information"
            title="Official school documents"
            sub={`CBSE Affiliation No. ${site.affiliation.number} · U-DISE ${site.affiliation.udise}`}
            align="center"
          />
          <div className="mt-12 flex flex-col gap-10">
            {groups.map((group, gi) => (
              <div key={group}>
                <Reveal
                  as="h3"
                  delay={gi * 40}
                  className="font-sans text-[13px] font-bold tracking-[0.14em] uppercase text-saffron-deep mb-4"
                >
                  {group}
                </Reveal>
                <div className="grid grid-cols-3 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[14px]">
                  {disclosureDocs
                    .filter((d) => d.group === group)
                    .map((d, i) => (
                      <Reveal
                        key={d.file}
                        as="a"
                        delay={i * 40}
                        {...{ href: d.file, target: "_blank", rel: "noopener" }}
                        className="group flex items-center gap-3.5 bg-white border border-line rounded-[16px] px-5 py-4 shadow-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-md"
                      >
                        <span className="flex-none flex size-10 items-center justify-center rounded-[11px] bg-paper-2 text-saffron-deep">
                          <FileText className="size-5" aria-hidden />
                        </span>
                        <span>
                          <span className="block font-sans font-bold text-[15px] text-navy group-hover:text-saffron-deep transition-colors">
                            {d.label}
                          </span>
                          <span className="block font-sans text-[12.5px] text-muted-2 mt-0.5">PDF · opens in new tab</span>
                        </span>
                      </Reveal>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need something else?"
        sub="Write to us and we'll help you find the right document or detail."
        primaryLabel="Contact the school"
        primaryHref="/contact"
        secondaryLabel="Back to home"
        secondaryHref="/"
      />
    </>
  );
}
