import styled from "styled-components";

import { ContentFrame } from "@/components/layout/ContentFrame/ContentFrame.styles";

export const FooterRoot = styled.footer`
  min-height: 95px;
  padding-block: var(--space-24);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 14px;

  ${ContentFrame} {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-16);
  }

  p {
    margin: 0;
  }

  ${ContentFrame} > p:last-of-type {
    flex-grow: 1;
    text-align: right;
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
