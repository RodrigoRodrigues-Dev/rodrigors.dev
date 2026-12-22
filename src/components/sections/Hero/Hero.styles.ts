import styled from "styled-components";

import { media } from "@/styles/media";

import {
  ContentBand,
  ContentFrame,
} from "@/components/layout/ContentFrame/ContentFrame.styles";

export const HeroSection = styled.section`
  position: relative;
  background-color: var(--color-surface);
  background-image: var(--gradient-opening);
  color: var(--color-text-inverse);

  [data-sword-pause] {
    position: absolute;
    bottom: 2px;
    right: 6px;
    z-index: 3;
    display: grid;
    place-items: center;
    width: var(--size-target);
    height: var(--size-target);
    border: 0;
    background: transparent;
    color: inherit;
    opacity: 0.7;
    cursor: pointer;
    &::before {
      content: "";
      display: block;
      width: 10px;
      height: 12px;
      border-inline: 3px solid currentColor;
      box-sizing: border-box;
    }
    &[data-paused]::before {
      width: 0;
      height: 0;
      border: 6px solid transparent;
      border-right: 0;
      border-left: 10px solid currentColor;
    }
    &:focus-visible {
      outline: 2px solid var(--color-focus-on-dark);
      opacity: 1;
    }
    &:hover {
      opacity: 1;
    }
  }
  &[data-theme-motion],
  &:has([data-sword-model][data-flight]) {
    isolation: isolate;
    overflow: clip;
  }

  &[data-theme-motion] [data-action="projects"] {
    position: relative;
    isolation: isolate;
  }

  [data-palette] {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }

  > [data-palette] {
    background-image: var(--gradient-opening);
  }

  ${media.from768} {
    &[data-theme-motion] [data-mark-name] [aria-hidden] {
      transition: color var(--motion-duration-theme) linear;
    }
  }

  > canvas {
    position: absolute;
    z-index: 2;
    pointer-events: none;
    mix-blend-mode: plus-lighter;
  }

  ${media.from1440} {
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

  ${media.from1920} {
    --type-hero-title: var(--type-hero-title-wide);
    --type-hero-name: var(--type-hero-name-wide);
    --type-hero-copy: var(--type-hero-copy-wide);
    --size-hero-control: var(--size-hero-control-wide);
  }
  isolation: isolate;
  overflow-x: clip;
  /* Both palette layers must stay below the blue light during the real switch. */
  [data-theme="vergil"] & > [data-palette] {
    z-index: -2;
  }
  > [data-hero-air] {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: -1;
  }
  [data-hero-air]::after {
    content: "";
    position: absolute;
    inset: 0;
    mask-image: linear-gradient(transparent, #000 9%, #000 88%, transparent);
    background-image: var(--air-noise, none);
    opacity: 0.029;
  }
  [data-ambient],
  [data-impact] {
    position: absolute;
    width: var(--air-size);
    height: var(--air-size);
    left: var(--air-x);
    top: var(--air-y);
    transform: translate(-50%, -50%);
  }
  [data-ambient] {
    background: radial-gradient(
      ellipse 44% 50%,
      var(--hero-dante-core),
      var(--hero-dante-mid) 43%,
      var(--hero-dante-edge) 67%,
      transparent
    );
  }
  [data-impact] {
    opacity: 0;
    background:
      radial-gradient(
        ellipse 32% 11% at 38% 76%,
        var(--hero-plunge-core),
        transparent 75%
      ),
      radial-gradient(
        ellipse 47% 42% at 42% 65%,
        var(--hero-plunge-halo),
        transparent 95%
      );
  }
  [data-tone="vergil"] [data-ambient] {
    opacity: 0.17;
    background: radial-gradient(
      ellipse 44% 50%,
      var(--hero-vergil-core) 0%,
      var(--hero-vergil-mid) 38%,
      var(--hero-vergil-edge) 64%,
      transparent
    );
  }
  [data-tone="vergil"] [data-impact] {
    transform: translate(-50%, -50%) rotate(25deg);
    background:
      radial-gradient(
        ellipse 37% 13% at 45% 59%,
        var(--hero-cut-core),
        transparent 77%
      ),
      radial-gradient(
        ellipse 47% 42% at 48% 53%,
        var(--hero-cut-halo),
        transparent 95%
      );
  }
  @media (prefers-reduced-motion: reduce) {
    [data-impact] {
      display: none;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    html[data-opening]:not([data-copy-visible]) & [data-opening-group] {
      opacity: 0;
    }
  }
`;

export const HeroBand = styled(ContentBand)``;

export const HeroFrame = styled(ContentFrame)`
  position: relative;
  padding-top: 24px;
  padding-bottom: 40px;

  ${media.from360} {
    padding-bottom: 15px;
  }

  ${media.from390} {
    padding-bottom: 19px;
  }

  ${media.from430} {
    padding-bottom: 13px;
  }

  ${media.from768} {
    padding-top: calc(40px - (100cqw - 768px) * 14 / 256);
    padding-bottom: 28px;
  }

  ${media.from1024} {
    padding-top: calc(26px + (100cqw - 1024px) * 8 / 170);
    padding-bottom: 12px;
  }

  ${media.from1194} {
    padding-top: 34px;
    padding-bottom: 4px;
  }

  ${media.from1280} {
    padding-top: 40px;
    padding-bottom: 0;
  }

  ${media.from1440} {
    padding-top: min(
      46px,
      calc(42px + (100cqw - var(--layout-stage-1440)) * 4 / 480)
    );
  }
`;

export const Title = styled.p`
  margin: 0;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 20px;
  font-weight: 500;
  line-height: 24px;

  ${media.from768} {
    color: var(--color-text-inverse);
    font-size: 26px;
    line-height: 31px;
  }

  ${media.from1440} {
    font-size: var(--type-hero-title, var(--type-hero-title-1440));
    line-height: min(
      36px,
      calc(31px + (100cqw - var(--layout-stage-1440)) * 5 / 480)
    );
  }
`;

export const Name = styled.h1`
  margin: 18px 0 0;
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 24px;
  font-weight: 500;
  line-height: 30px;

  ${media.from390} {
    margin-top: 12px;
  }

  ${media.from768} {
    margin-top: calc(13px - (100cqw - 768px) * 11 / 256);
    font-size: calc(30px + (100cqw - 768px) * 2 / 256);
    font-weight: 600;
    line-height: 1.26;
  }

  ${media.from1024} {
    margin-top: calc(2px + (100cqw - 1024px) * 3 / 170);
    font-size: calc(32px + (100cqw - 1024px) * 2 / 170);
  }

  ${media.from1194} {
    margin-top: 5px;
    font-size: 34px;
  }

  ${media.from1280} {
    margin-top: 12px;
  }

  ${media.from1440} {
    margin-top: calc(10px - (100cqw - var(--layout-stage-1440)) * 3 / 480);
    font-size: var(--type-hero-name, var(--type-hero-name-1440));
    font-weight: 500;
    line-height: min(
      52px,
      calc(46px + (100cqw - var(--layout-stage-1440)) * 6 / 480)
    );
  }

  ${media.from1920} {
    margin-top: min(
      17px,
      calc(7px + (100cqw - var(--layout-stage-1920)) * 10 / 640)
    );
    line-height: 52px;
  }
`;

export const Description = styled.p`
  margin: 4px 0 0;
  color: var(--color-text-inverse-secondary);
  font-size: 17px;
  font-weight: 400;
  line-height: normal;

  [data-variant="compact"],
  [data-variant="regular"] {
    display: none;
  }

  ${media.below390} {
    [data-variant="full"] {
      display: none;
    }

    [data-variant="compact"] {
      display: inline;
    }
  }

  ${media.from390To767} {
    [data-variant="full"] {
      display: none;
    }

    [data-variant="regular"] {
      display: inline;
    }
  }

  ${media.from768} {
    max-width: 425px;
    margin-top: calc(19px - (100cqw - 768px) * 11 / 256);
    font-size: 18px;
    line-height: 1.26;
  }

  ${media.from1024} {
    max-width: calc(550px + (100cqw - 1024px) * 70 / 170);
    margin-top: calc(8px + (100cqw - 1024px) * 5 / 170);
  }

  ${media.from1194} {
    max-width: 620px;
    margin-top: 13px;
    font-size: 19px;
  }

  ${media.from1280} {
    font-size: 20px;
  }

  ${media.from1440} {
    max-width: min(
      812px,
      calc(740px + (100cqw - var(--layout-stage-1440)) * 72 / 480)
    );
    margin-top: calc(11px + (100cqw - var(--layout-stage-1440)) * 2 / 480);
    font-size: var(--type-hero-copy, var(--type-hero-copy-1440));
    line-height: min(
      30px,
      calc(26px + (100cqw - var(--layout-stage-1440)) * 4 / 480)
    );
  }

  ${media.from1920} {
    max-width: 812px;
    margin-top: 13px;
    line-height: 30px;
  }
`;

export const Employment = styled.p`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin: 20px 0 0;
  color: var(--color-text-inverse-secondary);
  font-size: 16px;
  font-weight: 400;
  line-height: 19px;

  ${media.from390} {
    margin-top: 24px;
  }

  ${media.from768} {
    margin-top: calc(37px - (100cqw - 768px) * 22 / 256);
  }

  ${media.from1024} {
    margin-top: calc(15px + (100cqw - 1024px) * 4 / 170);
  }

  ${media.from1194} {
    margin-top: 19px;
  }

  ${media.from1280} {
    margin-top: 36px;
  }

  ${media.from1440} {
    margin-top: calc(14px + (100cqw - var(--layout-stage-1440)) * 4 / 480);
  }

  ${media.from1920} {
    margin-top: 18px;
  }
`;

export const AvailabilitySlot = styled.div`
  margin-top: 8px;

  p {
    min-height: 24px;
  }

  &:empty {
    display: none;
    margin: 0;
  }

  ${media.from1440} {
    margin-top: calc(9px + (100cqw - var(--layout-stage-1440)) / 480);
  }

  ${media.from1920} {
    margin-top: 10px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 17px;

  a {
    width: 100%;
  }

  ${media.from390} {
    flex-direction: row;
    gap: 12px;

    a {
      width: auto;
      flex: 1 1 0;
      min-width: 0;
    }
  }

  ${media.from431To767} {
    a {
      flex: 0 0 185px;
      width: 185px;
    }
  }

  ${media.from768} {
    gap: var(--space-16);
    margin-top: 16px;

    a[data-action="projects"] {
      flex: 0 0 248px;
      width: 248px;
    }

    a[data-action="contact"] {
      flex: 0 0 250px;
      width: 250px;
    }
  }

  ${media.from1440} {
    margin-top: calc(16px + (100cqw - var(--layout-stage-1440)) * 7 / 480);

    a[data-action="projects"] {
      flex-basis: min(
        272px,
        calc(248px + (100cqw - var(--layout-stage-1440)) * 24 / 480)
      );
      width: min(
        272px,
        calc(248px + (100cqw - var(--layout-stage-1440)) * 24 / 480)
      );
    }

    a[data-action="contact"] {
      flex-basis: min(
        274px,
        calc(250px + (100cqw - var(--layout-stage-1440)) * 24 / 480)
      );
      width: min(
        274px,
        calc(250px + (100cqw - var(--layout-stage-1440)) * 24 / 480)
      );
    }
  }

  ${media.from1920} {
    margin-top: 23px;
  }
  --hero-ink: var(--palette-dante-deep);
  --hero-flare: var(--hero-dante-flare);
  [data-theme="vergil"] & {
    --hero-ink: var(--palette-vergil-blue-800);
    --hero-flare: var(--hero-vergil-flare);
  }
  && a[data-action][data-size="hero"] {
    position: relative;
    isolation: isolate;
    background: none;
    border: 0;
    font-style: italic;
    gap: 12px;
    padding: 0;
  }
  && a[data-action="projects"][data-size="hero"],
  && a[data-action="projects"][data-size="hero"]:hover,
  && a[data-action="projects"][data-size="hero"]:active,
  && a[data-action="projects"][data-size="hero"]:focus-visible {
    background: none;
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
    transition: none;
  }
  && a[data-action]::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }
  && a[data-action="projects"]::before,
  && a[data-action="projects"] > [data-palette] {
    clip-path: polygon(
      4% 12%,
      0 10%,
      23% 6%,
      10% 4%,
      97% 0,
      89% 6%,
      100% 5%,
      96% 19%,
      99% 17%,
      95% 30%,
      97% 30%,
      93% 66%,
      98% 60%,
      92% 83%,
      96% 81%,
      89% 89%,
      100% 89%,
      66% 96%,
      78% 97%,
      3% 100%,
      8% 94%,
      0 94%,
      4% 77%,
      2% 80%,
      6% 45%,
      1% 49%,
      5% 29%,
      0 32%
    );
  }
  && a[data-action="projects"]::before {
    background: linear-gradient(
      110deg,
      var(--hero-ink),
      var(--color-accent) 54%,
      color-mix(in srgb, var(--hero-flare) 38%, var(--color-accent))
    );
  }
  && a[data-action="contact"]::before {
    background: linear-gradient(
      105deg,
      var(--hero-contact-start),
      var(--hero-contact-end)
    );
    clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%);
    border-block: 1px solid var(--color-border-strong);
  }
  && a[data-action="contact"]:hover::before {
    background: var(--hero-contact-hover);
    filter: brightness(1.2);
  }
  && a[data-action="projects"]:is(:hover, :active, :focus-visible)::before {
    filter: none;
  }
  [data-action] svg {
    width: 22px;
    height: 22px;
    flex: none;
  }
  @media (prefers-reduced-motion: no-preference) {
    [data-action] svg {
      transition: transform 0.25s;
    }
    [data-action]:is(:hover, :active) svg {
      transform: translateY(3px);
    }
  }
  @media (max-width: 767px) {
    && a[data-action][data-size="hero"] {
      font-size: clamp(13px, 3.8vw, 17px);
      gap: 4px;
      letter-spacing: 0;
    }
    [data-action] svg {
      width: 16px;
      height: 16px;
    }
  }
`;

export const MobileTools = styled.p`
  margin: 26px 0 0;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  /* IBM Plex Mono mede cerca de 344 px no Linux e 335 px no Windows.
     Sem este ajuste mínimo, a linha completa quebra em 390 px só no Linux. */
  letter-spacing: -0.01em;
  line-height: 20px;

  [data-tool] {
    white-space: nowrap;
  }

  [data-variant="regular"] {
    display: none;
  }

  ${media.from390} {
    [data-variant="compact"] {
      display: none;
    }

    [data-variant="regular"] {
      display: inline;
    }
  }

  ${media.from768} {
    display: none;
  }
`;

export const Summary = styled.div`
  display: none;

  ${media.from768} {
    display: grid;
    grid-template-columns: 270px 270px;
    column-gap: 85px;
    row-gap: 23px;
    width: 100%;
    margin-top: 27px;
    padding-top: 20px;
    border-top: 1px solid var(--color-border-strong);
  }

  ${media.from1024} {
    grid-template-columns: 1fr 1fr;
    column-gap: calc(36px - (100cqw - 1024px) * 12 / 170);
    row-gap: calc(14px - (100cqw - 1024px) * 14 / 170);
  }

  ${media.from1194} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 24px;
    row-gap: 0;
  }

  ${media.from1280} {
    column-gap: 15px;
    margin-top: 26px;
    padding-top: 20px;
    padding-bottom: 22px;
  }

  ${media.from1440} {
    column-gap: min(
      40px,
      calc(32px + (100cqw - var(--layout-stage-1440)) * 8 / 480)
    );
    margin-top: calc(26px + (100cqw - var(--layout-stage-1440)) * 4 / 480);
    padding-top: 24px;
    padding-bottom: calc(22px + (100cqw - var(--layout-stage-1440)) * 17 / 480);
  }

  ${media.from1920} {
    column-gap: 40px;
    margin-top: 30px;
    padding-bottom: min(
      49px,
      calc(39px + (100cqw - var(--layout-stage-1920)) * 10 / 640)
    );
  }
`;

export const SummaryColumn = styled.div`
  display: grid;
  gap: var(--space-8);
  min-width: 0;
`;

export const SummaryLabel = styled.p`
  margin: 0;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 20px;
  text-transform: uppercase;
`;

export const SummaryTitle = styled.p`
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
`;

export const SummaryDetail = styled.p`
  margin: 0;
  color: var(--color-text-inverse-secondary);
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
`;
