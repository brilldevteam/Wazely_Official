import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";
import en from "@/i18n/dictionaries/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.meta.siteTitle,
    short_name: siteConfig.companyName,
    description: en.meta.siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f1d35",
    lang: "en",
    icons: [
      {
        src: "/wazely-favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
