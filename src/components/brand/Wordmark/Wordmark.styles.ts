import styled from "styled-components";

import { media } from "@/styles/media";

export const WordmarkRoot = styled.p`
  display: flex;
  align-items: center;
  gap: 0;
  margin: 10px 0 0;
  color: var(--color-text-inverse);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 42px;
  font-weight: 400;
  line-height: normal;
  white-space: nowrap;

  [data-mark-name] {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }

  ${media.below320} {
    flex-wrap: wrap;
    white-space: normal;
    font-size: min(
      42px,
      calc((100vw - (2 * var(--layout-inline-compact))) / 4.75)
    );
  }

  ${media.from360} {
    font-size: 46px;
  }

  ${media.from390} {
    font-size: 47px;
  }

  ${media.from430} {
    font-size: 52px;
  }

  ${media.from768} {
    margin-top: 9px;
    font-size: calc(67.68px + (100cqw - 768px) * 10.32 / 256);
  }

  ${media.from1024} {
    font-size: calc(78px + (100cqw - 1024px) * 6 / 170);
  }

  ${media.from1194} {
    font-size: 84px;
  }

  ${media.from1280} {
    font-size: 86.48px;
  }

  ${media.from1440} {
    margin-top: 6px;
    font-size: calc(
      var(--type-hero-mark-1440) + (100cqw - var(--layout-stage-1440)) * 18 /
        480
    );
  }

  ${media.from1920} {
    margin-top: min(
      16px,
      calc(6px + (100cqw - var(--layout-stage-1920)) * 10 / 640)
    );
    font-size: min(
      var(--type-hero-mark-2560),
      calc(
        var(--type-hero-mark-1920) + (100cqw - var(--layout-stage-1920)) * 8 /
          640
      )
    );
  }

  &[data-size="header"] {
    gap: 0;
    margin: 0;
    font-size: 22px;
    letter-spacing: -0.7px;
    line-height: 34.1px;
  }
`;

export const Slash = styled.span`
  margin-right: 7px;
  color: var(--color-accent);
  font-weight: 600;

  @supports (background-clip: text) {
    @media (forced-colors: none) {
      background-image: linear-gradient(
        to bottom,
        var(--color-accent),
        var(--slash-end)
      );
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  ${media.from768} {
    margin-right: 12px;
  }

  ${media.from1440} {
    margin-right: 0.12766em;
  }
`;

export const Name = styled.span`
  font-weight: 600;
`;

export const Suffix = styled.span`
  font-weight: 400;
  opacity: 0.7;

  [data-size="header"] & {
    color: var(--color-text-muted);
    opacity: 1;
  }
`;
