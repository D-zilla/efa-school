import { Skeleton, SkeletonText, NewsSectionSkeleton } from "@/components/ui/Skeleton";

/**
 * Homepage skeleton — mirrors the hero/quick-links/news geometry so the swap
 * to real content causes no layout shift.
 */
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      {/* hero */}
      <section className="pt-14 pb-[70px]">
        <div className="wrap grid grid-cols-[1.02fr_1fr] max-nav:grid-cols-1 gap-14 items-center">
          <div>
            <Skeleton className="h-9 w-[180px] rounded-full" />
            <div className="mt-6 flex flex-col gap-3">
              <Skeleton className="h-[56px] w-[90%] rounded-xl" />
              <Skeleton className="h-[56px] w-3/4 rounded-xl" />
              <Skeleton className="h-[56px] w-1/2 rounded-xl" />
            </div>
            <SkeletonText lines={2} className="mt-6 max-w-[52ch]" />
            <div className="flex gap-[13px] mt-[30px]">
              <Skeleton className="h-[52px] w-[180px] rounded-full" />
              <Skeleton className="h-[52px] w-[180px] rounded-full" />
            </div>
            <div className="flex gap-[26px] mt-[38px]">
              {[0, 1, 2].map((i) => (
                <div key={i}>
                  <Skeleton className="h-[30px] w-16 rounded-md" />
                  <Skeleton className="h-[13px] w-20 rounded-md mt-2" />
                </div>
              ))}
            </div>
          </div>
          {/* collage geometry */}
          <div className="relative h-[520px] max-nav:h-[380px]">
            <Skeleton className="absolute inset-[0_70px_120px_0] rounded-[22px]" />
            <Skeleton className="absolute right-0 bottom-[60px] w-[230px] h-[200px] rounded-[22px]" />
            <Skeleton className="absolute left-6 bottom-0 w-[175px] h-[150px] rounded-[22px]" />
          </div>
        </div>
      </section>

      {/* trust strip */}
      <div className="bg-paper border-y border-line">
        <div className="wrap flex justify-around py-[22px] max-nav:grid max-nav:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-5 w-40 rounded-md" />
          ))}
        </div>
      </div>

      {/* quick links */}
      <section className="py-[88px] max-nav:py-16">
        <div className="wrap">
          <Skeleton className="h-[13px] w-28 rounded-md" />
          <Skeleton className="h-10 w-[420px] max-w-full rounded-lg mt-4" />
          <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-5 mt-[46px]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-[20px] p-[30px] border border-line bg-white shadow-sm">
                <Skeleton className="size-[54px] rounded-[16px]" />
                <Skeleton className="h-[22px] w-2/3 rounded-md mt-[18px]" />
                <SkeletonText lines={2} className="mt-3" />
                <Skeleton className="h-[14px] w-24 rounded-md mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* news */}
      <section className="bg-paper py-[88px] max-nav:py-16 border-y border-line">
        <div className="wrap">
          <Skeleton className="h-10 w-[300px] max-w-full rounded-lg" />
          <NewsSectionSkeleton />
        </div>
      </section>
    </div>
  );
}
