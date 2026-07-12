import Reveal from "@/components/ui/Reveal";

/** Eyebrow + section title (+ optional sub), left or centered. */
export default function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={`${align === "center" ? "text-center max-w-[58ch] mx-auto" : "max-w-[60ch]"} ${className}`.trim()}
    >
      <div className="font-sans text-[13px] font-bold tracking-[0.18em] uppercase text-saffron-deep">
        {eyebrow}
      </div>
      <h2 className="font-serif text-[40px] max-nav:text-[32px] text-navy mt-[13px] leading-[1.08]">
        {title}
      </h2>
      {sub && <p className="font-sans text-[15.5px] text-muted mt-3">{sub}</p>}
    </Reveal>
  );
}
