import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site-config";

const explore = [
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News & Events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
];

const information = [
  { label: "Fee Structure", href: "/fees" },
  { label: "Mandatory Disclosure", href: "/disclosure" },
  { label: "Faculty", href: "/about#faculty" },
  { label: "Prospectus", href: "/documents/prospectus.pdf" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-footer text-[#aeb8d6] font-sans">
      <div className="wrap">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1.2fr] max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[42px] pt-[62px] pb-[38px]">
          <div>
            <Link href="/" className="flex items-center gap-[13px]">
              <Image src="/images/efa-logo.png" alt="E.F.A. Public School logo" width={50} height={50} />
              <span className="font-serif text-[21px] font-bold text-white leading-none">
                E.F.A. Public School
              </span>
            </Link>
            <p className="text-[14.5px] leading-[1.7] mt-[15px] text-[#9aa5c6]">
              A CBSE-affiliated school in Ramgarh, Kaimur, Bihar — nurturing curious, confident and
              caring young people since {site.foundedYear}.
            </p>
          </div>

          <div>
            <h5 className="font-sans font-bold text-white text-[13.5px] tracking-[0.1em] uppercase mb-[17px]">
              Explore
            </h5>
            <ul className="flex flex-col gap-2.5">
              {explore.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14.5px] transition-colors duration-150 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-sans font-bold text-white text-[13.5px] tracking-[0.1em] uppercase mb-[17px]">
              Information
            </h5>
            <ul className="flex flex-col gap-2.5">
              {information.map((l) =>
                l.href.endsWith(".pdf") ? (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener"
                      className="text-[14.5px] transition-colors duration-150 hover:text-gold"
                    >
                      {l.label}
                    </a>
                  </li>
                ) : (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[14.5px] transition-colors duration-150 hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h5 className="font-sans font-bold text-white text-[13.5px] tracking-[0.1em] uppercase mb-[17px]">
              Reach Us
            </h5>
            <address className="not-italic">
              <div className="flex gap-[11px] text-[14.5px] mb-3 items-start">
                <MapPin className="size-[17px] flex-none mt-0.5 text-gold" aria-hidden />
                <span>{site.address.full}</span>
              </div>
              <div className="flex gap-[11px] text-[14.5px] mb-3 items-start">
                <Phone className="size-[17px] flex-none mt-0.5 text-gold" aria-hidden />
                <span>
                  <a href={site.phone.mainHref} className="transition-colors hover:text-gold">
                    {site.phone.main}
                  </a>{" "}
                  (Main)
                  <br />
                  <a href={site.phone.admissionsHref} className="transition-colors hover:text-gold">
                    {site.phone.admissions}
                  </a>{" "}
                  (Admissions)
                </span>
              </div>
              <div className="flex gap-[11px] text-[14.5px] mb-3 items-start">
                <Mail className="size-[17px] flex-none mt-0.5 text-gold" aria-hidden />
                <a href={`mailto:${site.email.info}`} className="transition-colors hover:text-gold">
                  {site.email.info}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 py-[22px] flex justify-between max-sm:flex-col max-sm:gap-2 text-[13px] text-[#7e89ab]">
          <span>© {new Date().getFullYear()} E.F.A. Public School. All rights reserved.</span>
          <span>
            Affiliation No. {site.affiliation.number} · U-DISE {site.affiliation.udise}
          </span>
        </div>
      </div>
    </footer>
  );
}
