import type { Metadata } from "next";
import CtaBand from "@/components/home/CtaBand";
import GalleryGrid, { type GalleryItem } from "@/components/gallery/GalleryGrid";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Life at E.F.A. Public School, Ramgarh — photos of our campus, classrooms, celebrations, sports and everyday moments in Kaimur, Bihar.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | E.F.A. Public School",
    description: "A glimpse into our classrooms, celebrations, sport and everyday moments.",
    images: [{ url: "/images/flag-celebration.jpg" }],
  },
};

const items: GalleryItem[] = [
  { src: "/images/students-group.jpg", alt: "EFA students gathered outside the school", title: "Morning Assembly", category: "Campus", caption: "Campus life", h: 2 },
  { src: "/images/classroom-teaching.jpg", alt: "A lesson in progress in an EFA classroom", title: "In the Classroom", category: "Classrooms", caption: "Learning together", h: 3 },
  { src: "/images/annual-day-dance.jpg", alt: "Students dancing on stage at Annual Day", title: "Annual Day", category: "Events", caption: "Celebrations", h: 1 },
  { src: "/images/volleyball-match.jpg", alt: "A volleyball match on the school ground", title: "Sports Day", category: "Sports", caption: "Team spirit", h: 2 },
  { src: "/images/library-books.jpg", alt: "Open books in the school library", title: "Library Time", category: "Campus", caption: "Quiet corners", h: 3 },
  { src: "/images/face-paint-tricolor.jpg", alt: "A student with tricolour face paint", title: "Art & Craft", category: "Classrooms", caption: "Creativity at work", h: 1 },
  { src: "/images/science-lab.jpg", alt: "A microscope in the science laboratory", title: "Science Lab", category: "Classrooms", caption: "Hands-on learning", h: 2 },
  { src: "/images/flag-celebration.jpg", alt: "Students hoisting the national flag at Independence Day", title: "Independence Day", category: "Events", caption: "Proud moments", h: 3 },
  { src: "/images/kids-football.jpg", alt: "Young children playing football on the field", title: "On the Field", category: "Sports", caption: "Game on", h: 1 },
  { src: "/images/campus-building.jpg", alt: "The E.F.A. Public School campus building", title: "Our Campus", category: "Campus", caption: "A safe space to grow", h: 2 },
  { src: "/images/singing-duo.jpg", alt: "Two students singing on the microphone", title: "Celebrations", category: "Events", caption: "Festivals together", h: 2 },
  { src: "/images/mentoring.jpg", alt: "A teacher guiding a group of students", title: "Group Activity", category: "Classrooms", caption: "Learning as a team", h: 1 },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Gallery", item: `${site.url}/gallery` },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumb="Gallery"
        title="Life at E.F.A."
        lede="A glimpse into our classrooms, celebrations, sport and everyday moments around the campus."
      />

      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <SectionHeader eyebrow="Our Moments" title="Browse the gallery" align="center" />
          <GalleryGrid items={items} />
        </div>
      </section>

      <CtaBand
        title="See it in person"
        sub="Photos only tell half the story. Come visit and feel the EFA warmth for yourself."
        primaryLabel="Apply for Admission"
        secondaryLabel="Plan a visit"
        secondaryHref="/contact"
      />
    </>
  );
}
