import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import ContactForm from "@/components/forms/ContactForm";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact E.F.A. Public School, Jangalchhera, Mahuar, Ramgarh, Kaimur (Bhabua), Bihar 821110. Main school: +91-7654265055 · Admissions: +91-8969464191 · info@efapublicschool.com",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | E.F.A. Public School",
    description: "Reach out by phone, email or the form — or simply come and visit us.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Contact"
        title="Get in touch"
        lede="We're always happy to hear from parents and well-wishers. Reach out by phone, email or the form below — or simply come and visit us."
      />

      {/* contact cards */}
      <section className="pt-10 pb-0">
        <div className="wrap">
          <div className="grid grid-cols-4 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[18px]">
            <Reveal className="bg-white border border-line rounded-[20px] px-6 py-7 shadow-md transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-lg">
              <span className="mb-4 flex size-[50px] items-center justify-center rounded-[14px] bg-navy text-white">
                <Phone className="size-[25px]" aria-hidden />
              </span>
              <h4 className="font-serif text-[18px] text-navy">Call us</h4>
              <p className="font-sans text-[14.5px] text-muted mt-[7px] leading-[1.5]">
                <a href={site.phone.mainHref} className="text-saffron-deep font-semibold">
                  {site.phone.main}
                </a>{" "}
                (Main)
                <br />
                <a href={site.phone.admissionsHref} className="text-saffron-deep font-semibold">
                  {site.phone.admissions}
                </a>{" "}
                (Admissions)
              </p>
            </Reveal>
            <Reveal delay={70} className="bg-white border border-line rounded-[20px] px-6 py-7 shadow-md transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-lg">
              <span className="mb-4 flex size-[50px] items-center justify-center rounded-[14px] bg-green text-white">
                <MessageCircle className="size-[25px]" aria-hidden />
              </span>
              <h4 className="font-serif text-[18px] text-navy">WhatsApp</h4>
              <p className="font-sans text-[14.5px] text-muted mt-[7px] leading-[1.5]">
                <a href={site.phone.whatsappHref} target="_blank" rel="noopener" className="text-saffron-deep font-semibold">
                  {site.phone.admissions}
                </a>
                <br />
                Quick replies
              </p>
            </Reveal>
            <Reveal delay={140} className="bg-white border border-line rounded-[20px] px-6 py-7 shadow-md transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-lg">
              <span className="mb-4 flex size-[50px] items-center justify-center rounded-[14px] bg-sky text-white">
                <Mail className="size-[25px]" aria-hidden />
              </span>
              <h4 className="font-serif text-[18px] text-navy">Email</h4>
              <p className="font-sans text-[14.5px] text-muted mt-[7px] leading-[1.5] break-words">
                <a href={`mailto:${site.email.info}`} className="text-saffron-deep font-semibold">
                  {site.email.info}
                </a>
              </p>
            </Reveal>
            <Reveal delay={210} className="bg-white border border-line rounded-[20px] px-6 py-7 shadow-md transition-[transform,box-shadow] duration-150 hover:-translate-y-[5px] hover:shadow-lg">
              <span className="mb-4 flex size-[50px] items-center justify-center rounded-[14px] bg-magenta text-white">
                <MapPin className="size-[25px]" aria-hidden />
              </span>
              <h4 className="font-serif text-[18px] text-navy">Visit</h4>
              <p className="font-sans text-[14.5px] text-muted mt-[7px] leading-[1.5]">{site.address.full}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* form + map */}
      <section className="pt-[50px] pb-[88px] max-nav:pb-16">
        <div className="wrap grid grid-cols-[1.1fr_1fr] max-nav:grid-cols-1 gap-[50px] items-start">
          <Reveal className="bg-white border border-line rounded-[24px] shadow-md overflow-hidden">
            <div className="bg-navy text-white px-8 py-[26px]">
              <h3 className="font-serif text-[23px] text-white">Send us a message</h3>
              <p className="font-sans text-[14px] text-[#c5cde6] mt-1.5">
                Fields marked <span className="text-gold">*</span> are required.
              </p>
            </div>
            <div className="p-8 max-sm:p-5">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={120}>
            {/* map card */}
            <div
              className="relative h-[300px] rounded-[20px] border border-line shadow-sm overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(21,33,73,.05), rgba(21,33,73,.1)), repeating-linear-gradient(0deg, rgba(21,33,73,.05) 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, rgba(21,33,73,.05) 0 1px, transparent 1px 40px), var(--color-paper)",
              }}
            >
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full" aria-hidden>
                <MapPin className="size-[46px] text-red drop-shadow-[0_4px_6px_rgba(0,0,0,.2)]" fill="currentColor" strokeWidth={1} />
              </span>
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-[12px] px-4 py-[13px] shadow-sm font-sans flex justify-between items-center gap-3">
                <div className="font-bold text-[14px] text-navy">
                  E.F.A. Public School
                  <span className="block font-medium text-[12.5px] text-muted-2 mt-0.5">
                    Jangalchhera, Mahuar, Ramgarh, Kaimur (Bhabua), Bihar
                  </span>
                </div>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener"
                  className="flex-none flex items-center gap-1.5 font-bold text-[13px] text-saffron-deep"
                >
                  <Send className="size-[15px]" aria-hidden />
                  Directions
                </a>
              </div>
            </div>

            {/* office hours */}
            <div className="mt-6 bg-white border border-line rounded-[20px] shadow-sm overflow-hidden">
              <div className="bg-paper-2 px-6 py-4 font-sans font-bold text-[14px] text-navy flex items-center gap-2.5">
                <Clock className="size-[19px] text-saffron-deep" aria-hidden />
                Office Hours
              </div>
              {site.officeHours.map((h) => (
                <div key={h.days} className="flex justify-between px-6 py-3.5 border-b border-line last:border-b-0 font-sans text-[14.5px]">
                  <span className="text-ink font-semibold">{h.days}</span>
                  <span className={"closed" in h && h.closed ? "text-red font-semibold" : "text-muted"}>{h.time}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Ready to take the next step?"
        sub="Begin your child's admission enquiry — it only takes a minute."
        primaryLabel="Apply for Admission"
        secondaryLabel="Back to home"
        secondaryHref="/"
      />
    </>
  );
}
