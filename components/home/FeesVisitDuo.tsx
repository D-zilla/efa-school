import { Download, MapPin, Phone, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { feeRows, site } from "@/lib/site-config";

export default function FeesVisitDuo() {
  return (
    <section id="fees" className="py-[88px] max-nav:py-16">
      <div className="wrap grid grid-cols-2 max-nav:grid-cols-1 gap-6">
        {/* fees panel */}
        <Reveal className="relative overflow-hidden rounded-[24px] bg-navy p-[42px] max-sm:p-7 text-white">
          <h2 className="font-serif text-[30px] text-white">Fees, made transparent</h2>
          <p className="font-sans text-[15.5px] text-[#c5cde6] mt-3 leading-[1.6]">
            Quality education that&rsquo;s fair and accessible — clear, class-wise fees with no
            surprises.
          </p>
          <div className="mt-6 rounded-[14px] overflow-hidden bg-white/7 border border-white/14">
            {feeRows.map((r, i) => (
              <div
                key={r.group}
                className={`flex justify-between px-[18px] py-[13px] font-sans text-[14.5px] ${
                  i < feeRows.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <span className="text-[#dfe5f5]">{r.group}</span>
                <span className="text-gold font-bold">{r.amount}</span>
              </div>
            ))}
          </div>
          <Button href="/fees" variant="saffron" radius="12" className="mt-[26px]">
            <Download aria-hidden />
            Download fee sheet
          </Button>
        </Reveal>

        {/* visit panel */}
        <Reveal
          id="contact"
          delay={100}
          className="relative overflow-hidden rounded-[24px] p-[42px] max-sm:p-7 text-white"
          style={{ background: "linear-gradient(135deg, var(--color-saffron), var(--color-saffron-deep))" }}
        >
          <h2 className="font-serif text-[30px] text-white">Come and visit us</h2>
          <p className="font-sans text-[15.5px] text-[#fff3e2] mt-3 leading-[1.6]">
            We&rsquo;d love to show you around. Walk the campus, meet our teachers and ask us
            anything.
          </p>
          <div className="flex gap-3 items-center font-sans text-[15.5px] font-medium mt-3.5">
            <MapPin className="size-5 flex-none" aria-hidden />
            {site.address.short}
          </div>
          <div className="flex gap-3 items-center font-sans text-[15.5px] font-medium mt-3.5">
            <Phone className="size-5 flex-none" aria-hidden />
            <a href={site.phone.mainHref} className="hover:underline">
              {site.phone.main}
            </a>
          </div>
          <Button href="/contact" variant="white" radius="12" className="mt-[26px]">
            <Send aria-hidden />
            Get directions
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
