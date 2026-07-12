import { FileText, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site-config";

export default function CtaBand({
  title = "Ready to join the EFA family?",
  sub = "Admissions are open. Enquire today and take the first step.",
  primaryLabel = "Start Admission Enquiry",
  primaryHref = "/admissions",
  secondaryLabel = "Call us",
  secondaryHref = site.phone.mainHref,
}: {
  title?: string;
  sub?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white text-center py-[88px] max-nav:py-16">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 130%, rgba(239,154,18,.28), transparent 50%)",
        }}
      />
      <div className="wrap relative">
        <Reveal as="h2" className="font-serif text-[42px] max-nav:text-[32px] text-white">
          {title}
        </Reveal>
        <Reveal
          as="p"
          delay={80}
          className="font-sans text-[18px] text-[#c8d0e8] mt-3.5 max-w-[52ch] mx-auto"
        >
          {sub}
        </Reveal>
        <Reveal delay={160} className="mt-[30px] flex flex-wrap gap-[13px] justify-center">
          <Button href={primaryHref} variant="saffron">
            <FileText aria-hidden />
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="ghost-inverse">
            <Phone aria-hidden />
            {secondaryLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
