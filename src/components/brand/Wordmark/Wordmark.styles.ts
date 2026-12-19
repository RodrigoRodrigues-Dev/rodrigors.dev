import styled from "styled-components";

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

  @media (max-width: 319px) {
    flex-wrap: wrap;
    white-space: normal;
    font-size: min(
      42px,
      calc((100vw - (2 * var(--layout-inline-compact))) / 4.75)
    );
  }

  @media (min-width: 360px) {
    font-size: 46px;
  }

  @media (min-width: 390px) {
    font-size: 47px;
  }

  @media (min-width: 430px) {
    font-size: 52px;
  }

  @media (min-width: 768px) {
    margin-top: 9px;
    font-size: calc(67.68px + (100cqw - 768px) * 10.32 / 256);
  }

  @media (min-width: 1024px) {
    font-size: calc(78px + (100cqw - 1024px) * 6 / 170);
  }

  @media (min-width: 1194px) {
    font-size: 84px;
  }

  @media (min-width: 1280px) {
    font-size: 86.48px;
  }

  @media (min-width: 1440px) {
    margin-top: 6px;
    font-size: var(--type-hero-mark, var(--type-hero-mark-1440));
  }

  @media (min-width: 1920px) {
    margin-top: min(
      16px,
      calc(6px + (100cqw - var(--layout-stage-1920)) * 10 / 640)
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

  @media (min-width: 768px) {
    margin-right: 12px;
  }

  @media (min-width: 1440px) {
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
