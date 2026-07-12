import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "EFA School",
    description:
      "A CBSE-affiliated school in Ramgarh, Kaimur, Bihar — nurturing curious, confident and caring young people since 2012.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ee",
    theme_color: "#152149",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
