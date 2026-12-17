import { ThemeSelector } from "@/components/theme/ThemeSelector";

import {
  Brand,
  BrandRow,
  BrandSuffix,
  HeaderLinks,
  HeaderRoot,
  SelectorSlot,
} from "./Header.styles";

type HeaderProps = {
  resumeUrl: string | null;
};

export function Header({ resumeUrl }: HeaderProps) {
  return (
    <HeaderRoot>
      <BrandRow>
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
          rodrigors
          <BrandSuffix>.dev</BrandSuffix>
        </Brand>
        <HeaderLinks aria-label="Atalhos">
          {resumeUrl ? (
            <a href={resumeUrl}>
              Currículo PDF <span aria-hidden="true">↓</span>
            </a>
          ) : null}
          <a data-kind="contact" href="#contato">
            Vamos conversar <span aria-hidden="true">↗</span>
          </a>
        </HeaderLinks>
      </BrandRow>
      <SelectorSlot>
        <ThemeSelector />
      </SelectorSlot>
    </HeaderRoot>
  );
}
