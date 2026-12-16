import type { MetadataRoute } from "next";

import { getSiteUrl, isIndexable } from "@/config/env";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/dev/",
    },
    host: getSiteUrl().origin,
  };
}
