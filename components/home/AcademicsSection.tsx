import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const stages = [
  {
    stage: "Foundational",
    title: "Pre-Primary",
    body: "Play-based early learning.",
    img: { src: "/images/kids-football.jpg", alt: "Young EFA children playing on the field" },
    delay: 0,
  },
  {
    stage: "Preparatory",
    title: "Classes I–V",
    body: "Literacy, numeracy & discovery.",
    img: { src: "/images/child-writing.jpg", alt: "A primary student practising writing" },
    delay: 80,
  },
  {
    stage: "Middle",
    title: "Classes VI–VIII",
    body: "Depth across subjects.",
    img: { src: "/images/smart-class.jpg", alt: "Middle school students in a smart classroom" },
    delay: 160,
  },
  {
    stage: "Secondary",
    title: "Classes IX–X",
    body: "Focused Board preparation.",
    img: { src: "/images/board-teaching.jpg", alt: "A teacher working through problems on the board" },
    delay: 240,
  },
];

export default function AcademicsSection() {
  return (
    <section id="academics" className="py-[88px] max-nav:py-16">
      <div className="wrap">
        <SectionHeader eyebrow="Academics" title="From first steps to Board years" align="center" />
        <div className="grid grid-cols-4 max-nav:grid-cols-2 max-sm:grid-cols-1 gap-[18px] mt-[46px]">
          {stages.map((s) => (
            <Reveal
              key={s.title}
              as="article"
              delay={s.delay}
              className="group rounded-[20px] overflow-hidden bg-white border border-line shadow-sm transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="h-[130px] overflow-hidden">
                <Photo
                  src={s.img.src}
                  alt={s.img.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw"
                  className="h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-[22px]">
                <div className="font-sans font-bold text-[12px] tracking-[0.1em] uppercase text-saffron-deep">
                  {s.stage}
                </div>
                <h4 className="font-serif text-[19px] text-navy mt-[7px]">{s.title}</h4>
                <p className="font-sans text-[13.5px] text-muted mt-2">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
