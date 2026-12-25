import { SiteFrame } from "@/components/layout/SiteFrame/SiteFrame";
import { fontVariables } from "@/lib/fonts";
import { createSiteMetadata } from "@/lib/metadata";
import StyledComponentsRegistry from "@/lib/registry";
import { hero3dInitScript } from "@/lib/hero/hero-3d-script";
import { heroOpeningInitScript } from "@/lib/hero/hero-opening-script";
import { themeChoiceScript, themeInitScript } from "@/lib/theme/theme-script";
import { loadHomeContent } from "@/services/content/load-home";
import { loadProjects } from "@/services/content/load-projects";
import {
  resolveHomeProjects,
  showsProjectsChapter,
} from "@/services/content/select-home-projects";

import "@/styles/global.css";

export const metadata = createSiteMetadata();

// The document is static and defaults to Dante. The blocking script may set
// Vergil before hydration, so React must not treat that attribute as a mismatch.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await loadHomeContent();
  const projects = resolveHomeProjects(await loadProjects());
  return (
    <html
      lang="pt-BR"
      data-theme="dante"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: heroOpeningInitScript }} />
        {hero3dInitScript ? (
          <script dangerouslySetInnerHTML={{ __html: hero3dInitScript }} />
        ) : null}
      </head>
      <body>
        <StyledComponentsRegistry>
          <SiteFrame
            resumeUrl={content.profile.resumeUrl}
            displayName={content.profile.displayName}
            showProjects={showsProjectsChapter(projects)}
          >
            {children}
          </SiteFrame>
        </StyledComponentsRegistry>
        <script dangerouslySetInnerHTML={{ __html: themeChoiceScript }} />
      </body>
    </html>
  );
}
