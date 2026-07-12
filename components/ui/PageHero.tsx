import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Inner-page hero band: breadcrumb + h1 + lede on the paper tint. */
export default function PageHero({
  crumb,
  title,
  lede,
}: {
  crumb: string;
  title: string;
  lede: string;
}) {
  return (
    <div className="bg-paper border-b border-line">
      <div className="wrap pt-[52px] pb-[56px]">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-sans text-[13.5px] font-semibold text-muted-2">
          <Link href="/" className="hover:text-saffron-deep transition-colors">
            Home
          </Link>
          <ChevronRight className="size-[14px]" aria-hidden />
          <span className="text-saffron-deep">{crumb}</span>
        </nav>
        <h1 className="font-serif font-bold text-[46px] max-nav:text-[36px] text-navy mt-[18px] leading-[1.05] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="font-sans text-[17.5px] text-muted mt-[14px] max-w-[62ch] leading-relaxed">{lede}</p>
      </div>
    </div>
  );
}
