import Photo from "@/components/ui/Photo";

/**
 * Three overlapping photos + floating gold blob and sky ring.
 * All infinite float animations are gated behind motion-safe.
 */
export default function HeroCollage() {
  return (
    <div className="relative h-[520px] max-nav:h-[380px]">
      {/* gold blob */}
      <div
        aria-hidden
        className="absolute -right-[30px] max-nav:right-0 -top-[30px] size-[240px] rounded-full bg-gold opacity-16 blur-[6px] motion-safe:animate-[floatY_7s_ease-in-out_infinite]"
      />

      <Photo
        src="/images/students-group.jpg"
        alt="Happy students of E.F.A. Public School gathered on the campus"
        priority
        sizes="(max-width: 900px) 100vw, 45vw"
        className="absolute inset-[0_70px_120px_0] rounded-[22px] border-[5px] border-white shadow-lg"
      />
      <Photo
        src="/images/classroom-teaching.jpg"
        alt="A teacher taking a class at E.F.A. Public School"
        sizes="230px"
        className="absolute right-0 bottom-[60px] w-[230px] h-[200px] rounded-[22px] border-[5px] border-white shadow-lg motion-safe:animate-[floatY_6s_ease-in-out_.3s_infinite]"
      />
      <Photo
        src="/images/activity-speech.jpg"
        alt="A young student with face paint speaking on the microphone"
        sizes="175px"
        className="absolute left-6 bottom-0 w-[175px] h-[150px] rounded-[22px] border-[5px] border-white shadow-lg motion-safe:animate-[floatY_6.8s_ease-in-out_.9s_infinite]"
      />

      {/* ring */}
      <div
        aria-hidden
        className="absolute -left-[26px] top-[90px] size-16 rounded-full border-[7px] border-[rgb(224,133,31)] opacity-50 motion-safe:animate-[floatY_5.5s_ease-in-out_.6s_infinite]"
      />
    </div>
  );
}
