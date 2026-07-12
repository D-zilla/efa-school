import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const tiles = [
  { src: "/images/students-group.jpg", alt: "EFA students gathered for assembly", span: "tall", delay: 0 },
  { src: "/images/classroom-teaching.jpg", alt: "A lesson in progress in an EFA classroom", span: "wide", delay: 60 },
  { src: "/images/library-books.jpg", alt: "Books in the EFA school library", span: "", delay: 120 },
  { src: "/images/volleyball-match.jpg", alt: "A volleyball match on the EFA sports ground", span: "", delay: 180 },
  { src: "/images/annual-day-dance.jpg", alt: "Students performing at the EFA Annual Day celebration", span: "wide", delay: 120 },
  { src: "/images/face-paint-tricolor.jpg", alt: "A student with tricolour face paint at an art activity", span: "", delay: 60 },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="pb-[88px] max-nav:pb-16">
      <div className="wrap">
        <SectionHeader eyebrow="Life at EFA" title="Moments from our campus" align="center" />
        <div className="grid grid-cols-4 max-nav:grid-cols-2 auto-rows-[160px] gap-3.5 mt-11">
          {tiles.map((t) => (
            <Reveal
              key={t.src}
              delay={t.delay}
              className={
                t.span === "tall" ? "row-span-2" : t.span === "wide" ? "col-span-2" : ""
              }
            >
              <Photo
                src={t.src}
                alt={t.alt}
                sizes="(max-width: 900px) 50vw, 25vw"
                className="h-full w-full rounded-[18px]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
