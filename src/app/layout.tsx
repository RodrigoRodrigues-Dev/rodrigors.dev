import { SiteFrame } from "@/components/layout/SiteFrame";
import { fontVariables } from "@/lib/fonts";
import { createSiteMetadata } from "@/lib/metadata";
import StyledComponentsRegistry from "@/lib/registry";
import { themeChoiceScript, themeInitScript } from "@/lib/theme-script";
import { loadHomeContent } from "@/services/content/load-home";

import "@/styles/global.css";

export const metadata = createSiteMetadata();

// The document is static and defaults to Dante. The blocking script may set
// Vergil before hydration, so React must not treat that attribute as a mismatch.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await loadHomeContent();
  return (
    <html
      lang="pt-BR"
      data-theme="dante"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <StyledComponentsRegistry>
          <SiteFrame
            resumeUrl={content.profile.resumeUrl}
            displayName={content.profile.displayName}
          >
            {children}
          </SiteFrame>
        </StyledComponentsRegistry>
        <script dangerouslySetInnerHTML={{ __html: themeChoiceScript }} />
      </body>
    </html>
  );
}
