import type { MetadataRoute } from "next";
import { headers } from "next/headers";

import {
  getSiteUrl,
  isRequestIndexable,
  requestOriginHost,
} from "@/config/env";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = requestOriginHost(await headers());

  if (!isRequestIndexable(host, "/")) {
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
