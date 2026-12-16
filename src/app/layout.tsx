import { fontVariables } from "@/lib/fonts";
import { createSiteMetadata } from "@/lib/metadata";
import StyledComponentsRegistry from "@/lib/registry";
import { themeInitScript } from "@/lib/theme-script";

import "@/styles/global.css";

export const metadata = createSiteMetadata();

// The document is static and defaults to Dante. The blocking script may set
// Vergil before hydration, so React must not treat that attribute as a mismatch.
export default function RootLayout({ children }: LayoutProps<"/">) {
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
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
