import { ThemeSelector } from "@/components/theme/ThemeSelector/ThemeSelector";

import {
  Appearance,
  AppearanceLabel,
  Brand,
  BrandSuffix,
  HeaderBand,
  HeaderFrame,
  HeaderLinks,
  HeaderRoot,
  SelectorSlot,
} from "./Header.styles";

type HeaderProps = {
  resumeUrl: string | null;
};

export function Header({ resumeUrl }: HeaderProps) {
  return (
    <HeaderRoot data-surface="dark">
      <HeaderBand>
        <HeaderFrame data-content-frame>
          <Brand>
            <svg
              width="11.888"
              height="22"
              viewBox="0 0 11.888 22"
              aria-hidden="true"
            >
              <path
                d="M8.888 0H11.888L3 22H0L8.888 0Z"
                fill="url(#header-slash)"
              />
              <defs>
                <linearGradient
                  id="header-slash"
                  x1="5.944"
                  y1="0"
                  x2="5.944"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="var(--color-accent)" />
                  <stop offset="1" stopColor="var(--header-slash-end)" />
                </linearGradient>
              </defs>
            </svg>
            <span>rodrigors</span>
            <BrandSuffix>.dev</BrandSuffix>
          </Brand>
          <Appearance>
            <AppearanceLabel>Aparência</AppearanceLabel>
            <SelectorSlot>
              <ThemeSelector />
            </SelectorSlot>
          </Appearance>
          <HeaderLinks aria-label="Atalhos">
            {resumeUrl ? (
              <a data-kind="resume" href={resumeUrl}>
                <span data-label="long">Baixar currículo PDF</span>
                <span data-label="short">Currículo PDF</span>{" "}
                <span data-glyph aria-hidden="true">
                  ↓
                </span>
              </a>
            ) : null}
            <a data-kind="contact" href="#contato">
              <span data-label="narrow">Contato</span>
              <span data-label="wide">Vamos conversar</span>{" "}
              <span data-glyph aria-hidden="true">
                ↗
              </span>
            </a>
          </HeaderLinks>
        </HeaderFrame>
      </HeaderBand>
    </HeaderRoot>
  );
}
