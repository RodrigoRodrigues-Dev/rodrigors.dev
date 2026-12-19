import {
  ContentBand,
  ContentFrame,
} from "@/components/layout/ContentFrame/ContentFrame.styles";
import { FooterRoot, ThemeLabel } from "./Footer.styles";

export function Footer({ displayName }: { displayName: string }) {
  return (
    <FooterRoot>
      <ContentBand>
        <ContentFrame>
          <p>{displayName}</p>
          <p>
            <ThemeLabel data-theme-label="dante">01 / Dante</ThemeLabel>
            <ThemeLabel data-theme-label="vergil">02 / Vergil</ThemeLabel>
          </p>
        </ContentFrame>
      </ContentBand>
    </FooterRoot>
  );
}
