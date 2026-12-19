import styled from "styled-components";

import { media } from "@/styles/media";

import {
  ContentBand,
  ContentFrame,
} from "@/components/layout/ContentFrame/ContentFrame.styles";

export const HeaderRoot = styled.header`
  --header-slash-end: #41131a;
  position: sticky;
  top: var(--layout-chapter-bar);
  z-index: var(--z-header);
  height: var(--layout-header-mobile);
  padding-block: var(--space-8);
  background-color: var(--color-surface);
  background-image: var(--gradient-opening);
  color: var(--color-text-inverse);

  [data-theme="vergil"] & {
    --header-slash-end: #132b41;
  }

  ${media.below320} {
    height: auto;
    min-height: var(--layout-header-mobile);
  }

  ${media.from768} {
    height: 84px;
    padding-block: 0;
  }

  ${media.from1280} {
    top: 0;
  }

  ${media.from1440} {
    height: min(
      var(--layout-header-wide),
      calc(
        var(--layout-header-desktop) + (100cqw - var(--layout-stage-1440)) / 60
      )
    );
  }

  ${media.from1920} {
    height: var(--layout-header-wide);
  }
`;

export const HeaderBand = styled(ContentBand)`
  height: 100%;
`;

export const HeaderFrame = styled(ContentFrame)`
  position: relative;
  display: grid;
  grid-template-areas:
    "brand links"
    "appearance appearance";
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: 44px 44px;
  align-content: center;
  align-items: center;
  column-gap: var(--space-12);
  row-gap: var(--space-8);
  height: 100%;

  ${media.below320} {
    grid-template-rows: auto auto;
    height: auto;
  }

  ${media.from768} {
    display: flex;
    column-gap: 20px;
    row-gap: 0;

    &::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      height: 1px;
      background: var(--color-border-strong);
    }
  }

  ${media.from1280} {
    column-gap: 0;
  }
`;

export const Brand = styled.p`
  grid-area: brand;
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 0;
  margin: 0;
  color: var(--color-text-inverse);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.7px;
  line-height: 34.1px;
  white-space: nowrap;

  svg {
    margin-right: 8px;
  }
`;

export const BrandSuffix = styled.span`
  color: var(--color-text-muted);
  font-weight: 400;
`;

export const Appearance = styled.div`
  grid-area: appearance;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  ${media.below320} {
    flex-wrap: wrap;
  }

  ${media.tabletNav} {
    gap: 26px;
    margin-left: 30px;
  }

  ${media.from1280} {
    gap: 21px;
    margin-left: auto;
  }
`;

export const AppearanceLabel = styled.span`
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 20px;
  text-transform: uppercase;
  white-space: nowrap;

  ${media.tabletNav} {
    font-size: 11px;
    line-height: 16px;
  }
`;

export const SelectorSlot = styled.div`
  flex: 1 1 auto;
  width: auto;
  min-width: 0;

  ${media.below320} {
    flex: 1 1 100%;
    width: 100%;
  }

  ${media.tabletNav} {
    flex: 0 0 244px;
    width: 244px;
    transform: translateY(-3px);
  }

  ${media.from1280} {
    flex: 0 0 280px;
    width: 280px;
  }
`;

export const HeaderLinks = styled.nav`
  grid-area: links;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-24);
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;
  white-space: nowrap;

  a {
    color: inherit;
    text-decoration: none;
  }

  a[data-kind="resume"] {
    line-height: 24px;
  }

  a[data-kind="contact"] {
    line-height: 21.7px;
  }

  [data-label="short"] {
    display: none;
  }

  [data-label="wide"] {
    display: none;
  }

  [data-glyph] {
    font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
    font-weight: 400;
  }

  ${media.from768} {
    margin-left: auto;

    [data-label="long"] {
      display: none;
    }

    [data-label="short"] {
      display: inline;
    }
  }

  ${media.from1280} {
    flex: 0 0 256px;
    width: 256px;
    margin-left: 32px;
  }

  ${media.from1440} {
    flex-basis: 280px;
    width: 280px;

    [data-label="narrow"] {
      display: none;
    }

    [data-label="wide"] {
      display: inline;
    }
  }

  ${media.below1280} {
    a[data-kind="contact"] {
      display: none;
    }
  }
`;
