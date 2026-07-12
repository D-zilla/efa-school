import Image from "next/image";

/**
 * A real photo in a placeholder-compatible wrapper: relative container,
 * object-cover fill image. Keeps the exact geometry the design gives the
 * `.ph` blocks, avoiding CLS.
 */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  sizes = "100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  // don't force `relative` when the caller positions the wrapper absolutely
  const position = /\babsolute\b/.test(className) ? "" : "relative";
  return (
    <div className={`${position} overflow-hidden ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`.trim()}
      />
    </div>
  );
}
