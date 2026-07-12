import { BookOpen, GraduationCap, Smile, UserRound } from "lucide-react";

const items = [
  { icon: GraduationCap, label: "CBSE Curriculum" },
  { icon: UserRound, label: "Small, caring classes" },
  { icon: BookOpen, label: "Smart classrooms" },
  { icon: Smile, label: "Activities & sport" },
];

export default function TrustStrip() {
  return (
    <div className="bg-paper border-y border-line">
      <div className="wrap flex max-nav:grid max-nav:grid-cols-2 items-center justify-around gap-y-4 py-[22px] font-sans">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-[11px] text-navy font-semibold text-[15px]">
            <Icon className="size-5 text-saffron-deep" strokeWidth={2} aria-hidden />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
