"use client";

import styled from "styled-components";

export const Grid = styled.div`
  @media (min-width: 1280px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) var(--layout-rail);
    align-items: start;
  }
`;

export const MenuSlot = styled.div`
  @media (min-width: 1280px) {
    display: none;
  }
`;

export const ChapterMenu = styled.details`
  background: var(--color-surface);
  color: var(--color-text-inverse);

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: var(--layout-chapter-bar);
    padding: 0 var(--layout-inline-compact);
    font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0;
    line-height: 22px;
    cursor: pointer;
  }

  @media (min-width: 390px) {
    summary {
      padding-inline: var(--layout-inline-mobile);
    }
  }
`;

export const MenuPanel = styled.div`
  padding: var(--space-12) var(--layout-inline-compact) var(--space-16);

  @media (min-width: 390px) {
    padding-inline: var(--layout-inline-mobile);
  }
`;

export const MenuHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 40px;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
  font-size: 13px;
  line-height: 20px;
`;

export const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 40px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-inverse);
  cursor: pointer;
`;

export const ChapterList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const ChapterLink = styled.a`
  display: flex;
  align-items: center;
  gap: var(--space-16);
  min-height: 44px;
  border-bottom: 1px solid var(--color-border-strong);
  color: var(--color-text-inverse);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  text-decoration: none;
  text-transform: uppercase;

  span {
    color: var(--color-focus-on-dark);
    font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    text-transform: none;
  }

  &[aria-current="true"] {
    box-shadow: inset 3px 0 0 var(--color-accent);
  }
`;

export const Rail = styled.nav`
  display: none;

  @media (min-width: 1280px) {
    display: block;
    position: sticky;
    top: var(--layout-header-desktop);
    height: calc(100vh - var(--layout-header-desktop));
    padding: var(--space-24) var(--space-12);
    border-left: 1px solid var(--color-border-strong);
  }
`;

export const RailList = styled.ul`
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const RailLink = styled.a`
  display: grid;
  grid-template-columns: 24px 1fr;
  align-items: center;
  min-height: 36px;
  color: var(--color-text-secondary);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  text-decoration: none;

  span {
    color: var(--color-text-muted);
    font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
    font-size: 13px;
    font-weight: 400;
  }

  &[aria-current="true"] {
    color: var(--color-text-primary);
    box-shadow: inset 3px 0 0 var(--color-accent);
  }
`;
