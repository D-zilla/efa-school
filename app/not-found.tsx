import type { Metadata } from "next";
import { Home } from "lucide-react";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-[120px]">
      <div className="wrap text-center">
        <div className="font-serif font-bold text-[88px] leading-none text-saffron-deep">404</div>
        <h1 className="font-serif font-bold text-[46px] max-nav:text-[36px] text-navy mt-4">
          Page not found
        </h1>
        <p className="font-sans text-[17px] text-muted mt-4 max-w-[52ch] mx-auto">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved. Let&rsquo;s get
          you back on track.
        </p>
        <div className="mt-[30px] flex justify-center">
          <Button href="/" variant="saffron">
            <Home aria-hidden />
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
