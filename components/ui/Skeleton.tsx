/**
 * Skeleton primitives. Base tone #eee9db (between paper-2 and line);
 * use tone="inverse" on navy/saffron panels.
 */
export function Skeleton({
  className = "",
  tone = "base",
}: {
  className?: string;
  tone?: "base" | "inverse";
}) {
  return (
    <div
      aria-hidden
      className={`animate-pulse ${tone === "base" ? "bg-[#eee9db]" : "bg-white/12"} ${className}`.trim()}
    />
  );
}

export function SkeletonText({ lines = 2, className = "" }: { lines?: number; className?: string }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`.trim()} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={`h-[14px] rounded-md ${i === lines - 1 ? "w-3/5" : "w-full"}`} />
      ))}
    </div>
  );
}

export function SkeletonCircle({ size = 54, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse bg-[#eee9db] rounded-full ${className}`.trim()}
      style={{ width: size, height: size }}
    />
  );
}

/** News-card shaped skeleton (image block + title + 2 lines). */
export function SkeletonNewsCard() {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden border border-line shadow-sm" aria-hidden>
      <Skeleton className="h-[180px] w-full rounded-none" />
      <div className="p-[22px]">
        <Skeleton className="h-[11px] w-24 rounded-md" />
        <Skeleton className="h-[19px] w-4/5 rounded-md mt-3" />
        <SkeletonText lines={2} className="mt-3" />
      </div>
    </div>
  );
}

export function NewsSectionSkeleton() {
  return (
    <div className="grid grid-cols-3 max-nav:grid-cols-1 gap-[22px] mt-11">
      <SkeletonNewsCard />
      <SkeletonNewsCard />
      <SkeletonNewsCard />
    </div>
  );
}
