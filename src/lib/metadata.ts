import type { Metadata } from "next";

import { getSiteUrl, isIndexingEnabledForBuild } from "@/config/env";

const title = "Rodrigo Rodrigues | Desenvolvedor Front-end React e Next.js";

const description =
  "Desenvolvedor front-end especializado em React, Next.js e React Native. Conheça meus projetos, experiência profissional e soluções para web e mobile.";

export function createSiteMetadata(): Metadata {
  const indexable = isIndexingEnabledForBuild();

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: title,
      template: "%s · Rodrigo Rodrigues",
    },
    description,
    applicationName: "rodrigors.dev",
    // Favicon is owned by themeInitScript / applyFavicon. Declaring icons here
    // makes Next reinsert Dante after hydration and override Vergil on reload.
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "rodrigors.dev",
      title,
      description,
      url: "/",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
  };
}
