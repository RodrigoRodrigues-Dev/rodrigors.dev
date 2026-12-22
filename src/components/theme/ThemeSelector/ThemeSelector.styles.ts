"use client";

import styled from "styled-components";

import { media } from "@/styles/media";

export const ThemeGroup = styled.div`
  display: flex;
  width: 100%;
  max-width: 280px;
  height: 44px;
  border: 1px solid transparent;
  background: transparent;

  ${media.tabletNav} {
    max-width: 244px;
    height: 38px;
  }

  ${media.below320} {
    flex-wrap: wrap;
    max-width: none;
    height: auto;
  }
`;

export const ThemeButton = styled.button`
  display: inline-flex;
  flex: 1 1 140px;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  min-width: 0;
  height: auto;
  align-self: stretch;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0;
  cursor: pointer;

  ${media.tabletNav} {
    gap: 6px;
    font-size: 11px;
    line-height: 16px;
  }

  ${media.below320} {
    flex: 1 1 140px;
    min-height: 44px;
  }

  [data-theme="dante"] &[data-theme-choice="dante"],
  [data-theme="vergil"] &[data-theme-choice="vergil"] {
    background: transparent;
    color: var(--color-text-inverse);
  }
  position: relative;
  isolation: isolate;
  font-size: 13px;
  &[data-theme-choice="dante"] {
    --flare16: var(--hero-dante-flare);
  }
  &[data-theme-choice="vergil"] {
    --flare16: var(--hero-vergil-flare);
  }
  img {
    filter: brightness(1.4);
    transform: scale(1.12);
    transition:
      transform 0.24s,
      filter 0.32s;
  }

  &:is(:hover, :focus-visible) img {
    transform: scale(1.11);
    filter: brightness(1.6) drop-shadow(0 0 5px var(--flare16));
  }

  @keyframes shine16 {
    35% {
      transform: scale(1.16);
      filter: brightness(2.6) drop-shadow(0 0 6px var(--flare16));
    }

    100% {
      transform: scale(1);
    }
  }

  img.shine16 {
    animation: shine16 0.55s ease-out;
  }
  &[aria-pressed="true"] img {
    filter: brightness(1.65);
    transform: scale(1.32) rotate(6deg);
  }
  &[aria-pressed="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: -1;
    background: linear-gradient(
      transparent 42%,
      color-mix(in srgb, var(--color-accent) 23%, transparent) 94%,
      var(--color-focus-on-dark) 94%
    );
  }
`;

export const Emblem = styled.img`
  width: 28px;
  height: 28px;
  object-fit: cover;

  ${media.tabletNav} {
    width: 24px;
    height: 24px;
  }
`;
