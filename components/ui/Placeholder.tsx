/**
 * Diagonal-stripe photo placeholder used wherever a real photo hasn't been
 * supplied yet. Swap for <Photo> (next/image) keeping the identical wrapper.
 */
export default function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`ph ${className}`.trim()} data-label={label} role="img" aria-label={`${label} (photo coming soon)`} />;
}
