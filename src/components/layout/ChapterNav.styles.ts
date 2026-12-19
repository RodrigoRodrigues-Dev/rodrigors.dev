"use client";

import styled from "styled-components";

import needleTip from "./scale-needle.svg";

const needleSrc = typeof needleTip === "string" ? needleTip : needleTip.src;

export const Grid = styled.div`
  @media (min-width: 1280px) {
    margin-right: var(--layout-rail);
  }
`;

export const Stage = styled.div`
  @media (min-width: 768px) {
    container-name: stage;
    container-type: inline-size;
    --layout-inline-fluid: calc(40px + (100% - 768px) / 32);
  }

  @media (min-width: 1024px) {
    --layout-inline-fluid: calc(48px + (100% - 1024px) * 8 / 170);
  }

  @media (min-width: 1440px) {
    container-name: stage;
    container-type: inline-size;
    --type-hero-mark: calc(
      var(--type-hero-mark-1440) + (100cqw - var(--layout-stage-1440)) * 18 /
        480
    );
    --type-hero-title: min(
      var(--type-hero-title-wide),
      calc(
        var(--type-hero-title-1440) + (100cqw - var(--layout-stage-1440)) * 2 /
          480
      )
    );
    --type-hero-name: min(
      var(--type-hero-name-wide),
      calc(
        var(--type-hero-name-1440) + (100cqw - var(--layout-stage-1440)) * 4 /
          480
      )
    );
    --type-hero-copy: min(
      var(--type-hero-copy-wide),
      calc(
        var(--type-hero-copy-1440) + (100cqw - var(--layout-stage-1440)) * 2 /
          480
      )
    );
    --size-hero-control: min(
      var(--size-hero-control-wide),
      calc(
        var(--size-hero-control-1440) + (100cqw - var(--layout-stage-1440)) *
          6 / 480
      )
    );
  }

  @media (min-width: 1920px) {
    --type-hero-mark: min(
      var(--type-hero-mark-2560),
      calc(
        var(--type-hero-mark-1920) + (100cqw - var(--layout-stage-1920)) * 8 /
          640
      )
    );
    --type-hero-title: var(--type-hero-title-wide);
    --type-hero-name: var(--type-hero-name-wide);
    --type-hero-copy: var(--type-hero-copy-wide);
    --size-hero-control: var(--size-hero-control-wide);
  }
`;

export const MenuSlot = styled.div`
  @media (min-width: 1280px) {
    display: none;
  }
`;

export const ChapterMenu = styled.details`
  position: sticky;
  top: 0;
  z-index: 6;
  background: #211f21;
  color: var(--color-text-inverse);

  [data-theme="vergil"] & {
    background: #1f2021;
  }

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

  @media (min-width: 390px) {
    summary {
      padding-inline: var(--layout-inline-mobile);
    }
  }

  @media (min-width: 768px) {
    summary {
      padding-inline: 40px;
    }

    &::before,
    &::after {
      height: 1px;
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
  padding: var(--space-12) var(--layout-inline-compact) var(--space-16);

  @media (min-width: 390px) {
    padding-inline: var(--layout-inline-mobile);
  }

  @media (min-width: 768px) {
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
`;

export const Rail = styled.nav`
  display: none;

  @media (min-width: 1280px) {
    display: flex;
    position: fixed;
    top: 0;
    right: 0;
    z-index: 5;
    flex-direction: column;
    gap: var(--space-24);
    width: var(--layout-rail);
    height: 100vh;
    padding: var(--space-24) 12px;
    background: #211f21;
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

    [data-theme="vergil"] & {
      background: #1f2021;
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
`;

export const RailLink = styled.a`
  display: flex;
  align-items: center;
  gap: 6px;
  width: 96px;
  height: 36px;
  padding: 0 0 0 3px;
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
    border-left-color: var(--color-focus-on-dark);
    background: var(--color-accent);
    color: var(--color-text-inverse);

    span {
      color: var(--color-focus-on-dark);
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
