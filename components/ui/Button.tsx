import Link from "next/link";
import { Loader2 } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "saffron" | "ghost" | "ghost-inverse" | "white";
type Radius = "pill" | "12";

const base =
  "font-sans font-bold text-[15.5px] px-[26px] py-[14px] inline-flex items-center gap-[9px] cursor-pointer transition-[transform,box-shadow,background-color,color,border-color] duration-150 [&_svg]:size-[18px] disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white shadow-md hover:bg-navy-700 hover:-translate-y-0.5",
  saffron: "bg-saffron text-[#3a2400] shadow-glow hover:bg-saffron-deep hover:text-white hover:-translate-y-0.5",
  ghost: "bg-white text-navy border-[1.5px] border-line-2 hover:border-navy",
  "ghost-inverse": "bg-transparent text-white border-[1.5px] border-white/40 hover:border-white",
  white: "bg-white text-saffron-deep hover:-translate-y-0.5 shadow-md",
};

type CommonProps = {
  variant?: Variant;
  radius?: Radius;
  loading?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", radius = "pill", loading, className = "", children, ...domProps } = props;
  const cls = `${base} ${variants[variant]} ${radius === "pill" ? "rounded-full" : "rounded-[12px]"} ${className}`.trim();

  if (props.href !== undefined) {
    const { href, ...rest } = domProps as { href: string } & Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      "href" | "className"
    >;
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={cls} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const rest = domProps as Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;
  return (
    <button className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading && <Loader2 className="animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
