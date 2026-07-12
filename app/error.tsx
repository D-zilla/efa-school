"use client";

import { useEffect } from "react";
import { Home, RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-[120px]">
      <div className="wrap text-center">
        <h1 className="font-serif font-bold text-[46px] max-nav:text-[36px] text-navy">
          Something went wrong
        </h1>
        <p className="font-sans text-[17px] text-muted mt-4 max-w-[52ch] mx-auto">
          Sorry — we couldn&rsquo;t load this page. Please try again, or head back to the homepage.
        </p>
        <div className="mt-[30px] flex flex-wrap gap-[13px] justify-center">
          <Button variant="saffron" onClick={reset}>
            <RotateCcw aria-hidden />
            Try again
          </Button>
          <Button href="/" variant="ghost">
            <Home aria-hidden />
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
