"use client";

import styled from "styled-components";

import { media } from "@/styles/media";

import needleTip from "@/assets/icons/scale-needle.svg";

const needleSrc = typeof needleTip === "string" ? needleTip : needleTip.src;

export const ChapterMenu = styled.details`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: var(--z-chapter-menu);
  background: var(--color-surface);
  color: var(--color-text-inverse);

  &::before,
  &::after {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 2px;
  }

  &::before {
    background: var(--color-border-strong);
  }

  &::after {
    width: var(--page-progress, 0%);
    background: var(--color-focus-on-dark);
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: var(--layout-chapter-bar);
    padding: 0 var(--layout-inline-compact);
    list-style: none;
    cursor: pointer;
  }

  summary:focus-visible {
    outline-offset: -4px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  ${media.from390} {
    summary {
      padding-inline: var(--layout-inline-mobile);
    }
  }

  ${media.from768} {
    summary {
      padding-inline: 40px;
    }

    &::before,
    &::after {
      height: 1px;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    &::after {
      transition: width 0.55s;
    }
  }
`;

export const CurrentChapter = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: var(--layout-chapter-bar);
  color: var(--color-text-inverse);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  text-transform: uppercase;

  [data-index] {
    color: var(--color-focus-on-dark);
    font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
    font-size: 13px;
    font-weight: 400;
    letter-spacing: 1.4px;
    line-height: 18px;
    text-transform: none;
  }

  svg {
    display: block;
  }
`;

export const MenuPercent = styled.span`
  color: var(--color-focus-on-dark);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 20px;
`;

export const MenuPanel = styled.div`
  max-height: calc(
    100vh - var(--layout-chapter-bar) - env(safe-area-inset-bottom, 0px)
  );
  max-height: calc(
    100dvh - var(--layout-chapter-bar) - env(safe-area-inset-bottom, 0px)
  );
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--space-12) var(--layout-inline-compact) var(--space-16);
  padding-bottom: calc(var(--space-16) + env(safe-area-inset-bottom, 0px));

  ${media.from390} {
    padding-inline: var(--layout-inline-mobile);
  }

  ${media.from768} {
    padding-inline: 40px;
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
  padding-inline: 10px;
  &[aria-current="true"] {
    position: relative;
    isolation: isolate;
    box-shadow: none;
    color: white;
    span {
      color: var(--color-focus-on-dark);
    }
    &::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      clip-path: polygon(0 0, 100% 0, 97% 100%, 0 100%);
      background: linear-gradient(
        95deg,
        color-mix(in srgb, var(--color-accent) 38%, transparent),
        transparent
      );
      border-left: 2px solid var(--color-focus-on-dark);
    }
  }
`;

export const Rail = styled.nav`
  display: none;

  ${media.from1280} {
    display: flex;
    position: fixed;
    top: 0;
    right: 0;
    z-index: var(--z-rail);
    flex-direction: column;
    gap: var(--space-24);
    width: var(--layout-rail);
    height: 100vh;
    padding: var(--space-24) 12px;
    background: var(--color-surface);
    color: var(--color-text-inverse-secondary);

    &::before {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 1px;
      background: var(--color-border-strong);
    }
  }
`;

export const RailLabel = styled.p`
  margin: 0;
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 1.4px;
  line-height: 18px;
  text-transform: uppercase;
`;

export const RailList = styled.ul`
  display: flex;
  flex-direction: column;
  width: 96px;
  margin: 0;
  padding: 0;
  list-style: none;
  --rail-row: 36px;
  position: relative;
  isolation: isolate;
  &::before {
    content: "";
    position: absolute;
    left: -4px;
    right: -6px;
    top: 0;
    height: var(--rail-row);
    pointer-events: none;
    z-index: -1;
    clip-path: polygon(0 8%, 100% 8%, 94% 92%, 0 92%);
    background: linear-gradient(
      100deg,
      color-mix(in srgb, var(--color-accent) 46%, transparent),
      color-mix(in srgb, var(--color-accent) 12%, transparent)
    );
    border-left: 2px solid var(--color-focus-on-dark);
    transform: translateY(calc(var(--rail-index, 0) * 100%));
  }
  @media (prefers-reduced-motion: no-preference) {
    &::before {
      transition: transform 0.38s cubic-bezier(0.21, 0.87, 0.26, 1);
    }
  }
`;

export const RailLink = styled.a`
  display: flex;
  align-items: center;
  gap: 6px;
  width: 96px;
  height: var(--rail-row);
  padding: 0 0 0 1px;
  border-left: 2px solid transparent;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 20px;
  text-decoration: none;
  text-transform: uppercase;

  span {
    width: 15px;
    color: inherit;
    font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 1.4px;
    line-height: 18px;
    text-transform: none;
  }

  &[aria-current="true"] {
    color: var(--color-focus-on-dark);

    span {
      color: var(--color-focus-on-dark);
    }
  }
  gap: 5px;
  font-size: 13.5px;
  span {
    letter-spacing: 0.5px;
  }
  &:not([aria-current]) span {
    opacity: 0.78;
  }
  &:is(:hover, :focus-visible) {
    color: var(--color-focus-on-dark);
  }
  @media (prefers-reduced-motion: no-preference) {
    transition:
      color 0.2s,
      transform 0.22s;
    &:hover {
      transform: translateX(2px);
    }
  }
`;

export const Scale = styled.div`
  position: relative;
  flex: 1 1 auto;
  width: 96px;
  min-height: 0;
  overflow: hidden;
`;

export const ScaleName = styled.span`
  position: absolute;
  top: 50%;
  left: 3px;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0;
  line-height: 31px;
  text-transform: uppercase;
  white-space: nowrap;
  writing-mode: vertical-rl;
  translate: 0 -50%;
  rotate: 180deg;
  color: var(--color-text-inverse);
`;

export const ScaleColumn = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 37px;
  width: 59px;
  overflow: hidden;
`;

export const ScaleTrack = styled.div`
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.55s cubic-bezier(0.25, 0.85, 0.23, 1);
  }
`;

export const ScaleMark = styled.span`
  position: absolute;
  right: 0;
  left: 0;
  height: 0;

  b {
    position: absolute;
    right: 40px;
    bottom: 2px;
    color: var(--color-text-inverse-secondary);
    font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    font-style: normal;
    letter-spacing: 1.4px;
    line-height: 18px;
  }

  i {
    position: absolute;
    top: 0;
    right: 0;
    width: 12px;
    height: 1px;
    background: var(--color-border-strong);
    transform: translateY(-50%);
  }

  &[data-major="true"] i {
    width: 24px;
  }
  &[data-major] i {
    background: var(--color-border-strong);
  }
`;

export const ScaleNeedle = styled.span`
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  z-index: 1;
  height: 2px;
  background: var(--color-focus-on-dark);
  transform: translateY(-50%);
  /* Same bloom as V16.2 rail needle — theme flare on Dante/Vergil. */
  filter: drop-shadow(0 0 4px var(--flare16));

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 0;
    width: 8px;
    height: 8px;
    background: var(--color-focus-on-dark);
    transform: translateY(-50%);
    mask-image: url("${needleSrc}");
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    mask-mode: alpha;
  }
`;

export const PageMeter = styled.p`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 96px;
  height: 22px;
  margin: 0;
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;

  span:first-child {
    font-size: 11px;
    letter-spacing: 1.4px;
    line-height: 18px;
    text-transform: uppercase;
  }

  span:last-child {
    color: var(--color-focus-on-dark);
    font-size: 13px;
    letter-spacing: 0;
    line-height: 20px;
  }
`;
