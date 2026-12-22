import styled from "styled-components";

import { media } from "@/styles/media";

export const Page = styled.main.attrs({
  id: "conteudo",
  tabIndex: -1,
})`
  width: min(100%, var(--layout-content-max));
  margin-inline: auto;
  padding: var(--space-32) var(--layout-inline-compact) var(--space-72);

  ${media.from390} {
    padding-inline: var(--layout-inline-mobile);
  }

  ${media.from1280} {
    padding-inline: var(--layout-inline-desktop);
  }
`;

export const Title = styled.h1`
  margin: 0 0 var(--space-16);
  font-family: var(--font-cormorant), Georgia, serif;
  font-weight: 500;
  font-size: 2.5rem;
  line-height: 1;
  letter-spacing: -0.04em;
`;

export const Lead = styled.p`
  max-width: 65ch;
  margin: 0 0 var(--space-32);
  color: var(--color-text-secondary);
`;

export const Section = styled.section`
  margin-top: var(--space-40);
`;

export const SectionTitle = styled.h2`
  margin: 0 0 var(--space-16);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-weight: 800;
  font-size: 1.75rem;
  letter-spacing: 0.02em;
`;

export const Specimen = styled.p`
  margin: 0 0 var(--space-12);
`;

export const SwatchGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
  gap: var(--space-12);
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Swatch = styled.li`
  display: grid;
  gap: var(--space-8);
  min-width: 0;
`;

export const SwatchColor = styled.span<{ $token: string }>`
  display: block;
  min-height: var(--size-target);
  border: 1px solid var(--color-border-strong);
  background: var(${(props) => props.$token});
`;

export const SwatchName = styled.span`
  font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`;

export const ContrastList = styled.div`
  display: grid;
  gap: var(--space-12);
`;

export const ContrastSample = styled.p<{
  $surface: "page" | "inverse" | "accent";
}>`
  margin: 0;
  padding: var(--space-16);
  background: ${(props) =>
    props.$surface === "page"
      ? "var(--color-background)"
      : props.$surface === "accent"
        ? "var(--color-accent)"
        : "var(--color-surface)"};
  color: ${(props) =>
    props.$surface === "page"
      ? "var(--color-text-primary)"
      : props.$surface === "accent"
        ? "var(--color-on-accent)"
        : "var(--color-text-inverse)"};
  border: 1px solid var(--color-border);
`;

export const ProofPanel = styled.section`
  margin-top: var(--space-16);
  padding: var(--space-24);
  background: var(--color-surface);
  color: var(--color-text-inverse);
  border: 1px solid var(--color-border-strong);

  a {
    color: var(--color-text-inverse);
  }
`;

export const ComponentRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: var(--size-target);
`;
