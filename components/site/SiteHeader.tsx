"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-config";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 30));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // close the drawer on route change (state adjustment during render)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // lock body scroll while the drawer is open; Escape closes it
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-30 bg-white/92 backdrop-blur-[12px] border-b border-line transition-shadow duration-[250ms] ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="wrap flex items-center justify-between h-[84px]">
        <Link href="/" className="flex items-center gap-[13px]" aria-label="E.F.A. Public School — home">
          <Image src="/images/efa-logo.png" alt="" width={52} height={52} priority />
          <span>
            <span className="block font-serif text-[21px] font-bold text-navy leading-none">
              E.F.A. Public School
            </span>
            <span className="block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-saffron-deep mt-[5px]">
              Kaimur · Bihar
            </span>
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden nav:flex items-center gap-7 font-sans font-semibold text-[15px]" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`transition-colors duration-150 hover:text-saffron-deep ${
                pathname === l.href ? "text-saffron-deep" : "text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/admissions"
            className="bg-saffron text-[#3a2400] px-5 py-[11px] rounded-[12px] shadow-glow-sm transition-colors duration-150 hover:bg-saffron-deep hover:text-white"
          >
            Enquire Now
          </Link>
        </nav>

        {/* hamburger (<900px) */}
        <button
          type="button"
          className="nav:hidden flex items-center justify-center size-11 -mr-2 text-navy"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-[26px]" aria-hidden /> : <Menu className="size-[26px]" aria-hidden />}
        </button>
      </div>

      {/* mobile slide-down menu */}
      <div
        id="mobile-menu"
        className={`nav:hidden overflow-hidden bg-white border-b border-line transition-[max-height] duration-300 ease-out ${
          open ? "max-h-[440px] shadow-md" : "max-h-0 border-b-0"
        }`}
      >
        <nav className="wrap py-4 flex flex-col font-sans font-semibold text-[16px]" aria-label="Mobile">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`py-3 border-b border-line last:border-b-0 min-h-11 flex items-center ${
                pathname === l.href ? "text-saffron-deep" : "text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/admissions"
            className="mt-4 mb-2 bg-saffron text-[#3a2400] px-5 py-3 rounded-[12px] shadow-glow-sm text-center"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
