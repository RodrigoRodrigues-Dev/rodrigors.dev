import styled from "styled-components";

export const FooterRoot = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-height: 95px;
  padding: var(--space-24) var(--layout-inline-compact);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 14px;

  p {
    margin: 0;
  }

  @media (min-width: 390px) {
    padding-inline: var(--layout-inline-mobile);
  }

  @media (min-width: 1280px) {
    padding-inline: var(--layout-inline-desktop);
  }
`;

export const ThemeLabel = styled.span`
  font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
  font-size: 13px;

  &[data-theme-label="dante"] {
    display: inline;
  }

  &[data-theme-label="vergil"] {
    display: none;
  }

  [data-theme="vergil"] &[data-theme-label="dante"] {
    display: none;
  }

  [data-theme="vergil"] &[data-theme-label="vergil"] {
    display: inline;
  }
`;
