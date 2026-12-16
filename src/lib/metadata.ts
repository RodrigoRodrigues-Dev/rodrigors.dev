import type { Metadata } from "next";

import { getSiteUrl, isIndexingEnabledForBuild } from "@/config/env";

const description =
  "Portfólio de Rodrigo Rodrigues, desenvolvedor front-end. A V2 ainda está em fundação.";

export function createSiteMetadata(): Metadata {
  const indexable = isIndexingEnabledForBuild();

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: "Rodrigo Rodrigues",
      template: "%s · Rodrigo Rodrigues",
    },
    description,
    applicationName: "rodrigors.dev",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "rodrigors.dev",
      title: "Rodrigo Rodrigues",
      description,
      url: "/",
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
  };
}
