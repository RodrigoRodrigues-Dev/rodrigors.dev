import styled from "styled-components";

import {
  ContentBand,
  ContentFrame,
} from "@/components/layout/ContentFrame/ContentFrame.styles";

export const HeroSection = styled.section`
  position: relative;
  background-color: var(--color-surface);
  background-image: linear-gradient(90deg, #211f21, #302b30);
  color: var(--color-text-inverse);

  [data-theme="vergil"] & {
    background-image: linear-gradient(90deg, #1f2021, #2b2c30);
  }
`;

export const HeroBand = styled(ContentBand)``;

export const HeroFrame = styled(ContentFrame)`
  position: relative;
  padding-top: 24px;
  padding-bottom: 40px;

  @media (min-width: 360px) {
    padding-bottom: 15px;
  }

  @media (min-width: 390px) {
    padding-bottom: 19px;
  }

  @media (min-width: 430px) {
    padding-bottom: 13px;
  }

  @media (min-width: 768px) {
    padding-top: calc(40px - (100cqw - 768px) * 14 / 256);
    padding-bottom: 28px;
  }

  @media (min-width: 1024px) {
    padding-top: calc(26px + (100cqw - 1024px) * 8 / 170);
    padding-bottom: 12px;
  }

  @media (min-width: 1194px) {
    padding-top: 34px;
    padding-bottom: 4px;
  }

  @media (min-width: 1280px) {
    padding-top: 40px;
    padding-bottom: 0;
  }

  @media (min-width: 1440px) {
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

  @media (min-width: 768px) {
    color: var(--color-text-inverse);
    font-size: 26px;
    line-height: 31px;
  }

  @media (min-width: 1440px) {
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

  @media (min-width: 390px) {
    margin-top: 12px;
  }

  @media (min-width: 768px) {
    margin-top: calc(13px - (100cqw - 768px) * 11 / 256);
    font-size: calc(30px + (100cqw - 768px) * 2 / 256);
    font-weight: 600;
    line-height: 1.26;
  }

  @media (min-width: 1024px) {
    margin-top: calc(2px + (100cqw - 1024px) * 3 / 170);
    font-size: calc(32px + (100cqw - 1024px) * 2 / 170);
  }

  @media (min-width: 1194px) {
    margin-top: 5px;
    font-size: 34px;
  }

  @media (min-width: 1280px) {
    margin-top: 12px;
    font-size: 34px;
  }

  @media (min-width: 1440px) {
    margin-top: calc(10px - (100cqw - var(--layout-stage-1440)) * 3 / 480);
    font-size: var(--type-hero-name, var(--type-hero-name-1440));
    font-weight: 500;
    line-height: min(
      52px,
      calc(46px + (100cqw - var(--layout-stage-1440)) * 6 / 480)
    );
  }

  @media (min-width: 1920px) {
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

  @media (max-width: 389px) {
    [data-variant="full"] {
      display: none;
    }

    [data-variant="compact"] {
      display: inline;
    }
  }

  @media (min-width: 390px) and (max-width: 767px) {
    [data-variant="full"] {
      display: none;
    }

    [data-variant="regular"] {
      display: inline;
    }
  }

  @media (min-width: 768px) {
    max-width: 425px;
    margin-top: calc(19px - (100cqw - 768px) * 11 / 256);
    font-size: 18px;
    line-height: 1.26;
  }

  @media (min-width: 1024px) {
    max-width: calc(550px + (100cqw - 1024px) * 70 / 170);
    margin-top: calc(8px + (100cqw - 1024px) * 5 / 170);
  }

  @media (min-width: 1194px) {
    max-width: 620px;
    margin-top: 13px;
    font-size: 19px;
  }

  @media (min-width: 1280px) {
    max-width: 620px;
    margin-top: 13px;
    font-size: 20px;
  }

  @media (min-width: 1440px) {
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

  @media (min-width: 1920px) {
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

  @media (min-width: 390px) {
    margin-top: 24px;
  }

  @media (min-width: 768px) {
    margin-top: calc(37px - (100cqw - 768px) * 22 / 256);
  }

  @media (min-width: 1024px) {
    margin-top: calc(15px + (100cqw - 1024px) * 4 / 170);
  }

  @media (min-width: 1194px) {
    margin-top: 19px;
  }

  @media (min-width: 1280px) {
    margin-top: 36px;
  }

  @media (min-width: 1440px) {
    margin-top: calc(14px + (100cqw - var(--layout-stage-1440)) * 4 / 480);
  }

  @media (min-width: 1920px) {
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

  @media (min-width: 1440px) {
    margin-top: calc(9px + (100cqw - var(--layout-stage-1440)) / 480);
  }

  @media (min-width: 1920px) {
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

  @media (min-width: 390px) {
    flex-direction: row;
    gap: 12px;

    a {
      width: auto;
      flex: 1 1 0;
      min-width: 0;
    }
  }

  @media (min-width: 431px) and (max-width: 767px) {
    a {
      flex: 0 0 185px;
      width: 185px;
    }
  }

  @media (min-width: 768px) {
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

  @media (min-width: 1440px) {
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

  @media (min-width: 1920px) {
    margin-top: 23px;
  }
`;

export const Summary = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 270px 270px;
    column-gap: 85px;
    row-gap: 23px;
    width: 100%;
    margin-top: 27px;
    padding-top: 20px;
    border-top: 1px solid var(--color-border-strong);
  }

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    column-gap: calc(36px - (100cqw - 1024px) * 12 / 170);
    row-gap: calc(14px - (100cqw - 1024px) * 14 / 170);
  }

  @media (min-width: 1194px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 24px;
    row-gap: 0;
  }

  @media (min-width: 1280px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 15px;
    row-gap: 0;
    width: 100%;
    margin-top: 26px;
    padding-top: 20px;
    padding-bottom: 22px;
  }

  @media (min-width: 1440px) {
    column-gap: min(
      40px,
      calc(32px + (100cqw - var(--layout-stage-1440)) * 8 / 480)
    );
    margin-top: calc(26px + (100cqw - var(--layout-stage-1440)) * 4 / 480);
    padding-top: 24px;
    padding-bottom: calc(22px + (100cqw - var(--layout-stage-1440)) * 17 / 480);
  }

  @media (min-width: 1920px) {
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

  @media (min-width: 390px) {
    [data-variant="compact"] {
      display: none;
    }

    [data-variant="regular"] {
      display: inline;
    }
  }

  @media (min-width: 768px) {
    display: none;
  }
`;

export const Sword = styled.div`
  display: none;
  position: absolute;
  z-index: 1;
  opacity: 0.92;
  pointer-events: none;

  img {
    object-fit: contain;
  }

  @media (min-width: 768px) {
    &[data-sword="dante"] {
      display: block;
      top: 60px;
      right: calc(58.4px + (100cqw - 768px) * 18.4 / 256);
      width: calc(141.2px + (100cqw - 768px) * 28 / 256);
      height: calc(242px + (100cqw - 768px) * 48 / 256);
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      display: block;
      top: 60px;
      right: calc(118.6px - (100cqw - 768px) * 19.4 / 256);
      width: calc(119px + (100cqw - 768px) * 27.8 / 256);
      height: calc(235px + (100cqw - 768px) * 55 / 256);

      img {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20.956%;
        max-width: none;
        height: 104.188%;
        transform: translate(-50%, -50%) rotate(23.0991deg);
      }
    }
  }

  @media (min-width: 1024px) {
    &[data-sword="dante"] {
      right: calc(76.8px + (100cqw - 1024px) * 23.5 / 170);
      width: calc(169.2px + (100cqw - 1024px) * 17.5 / 170);
      height: calc(290px + (100cqw - 1024px) * 30 / 170);
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      right: calc(99.2px + (100cqw - 1024px) * 25.8 / 170);
      width: calc(146.8px + (100cqw - 1024px) * 15.2 / 170);
      height: calc(290px + (100cqw - 1024px) * 30 / 170);
    }
  }

  @media (min-width: 1280px) {
    &[data-sword="dante"] {
      top: 61px;
      right: 113px;
      width: 193px;
      height: 330px;
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      top: 61px;
      right: 64px;
      width: 162px;
      height: 321px;
    }
  }

  @media (min-width: 1440px) {
    &[data-sword="dante"] {
      top: calc(62px - (100cqw - var(--layout-stage-1440)) * 0.0125);
      right: calc(146px + (100cqw - var(--layout-stage-1440)) * 0.1173267365);
      width: calc(214px + (100cqw - var(--layout-stage-1440)) * 0.0889232635);
      height: calc(367px + (100cqw - var(--layout-stage-1440)) * 0.1521422704);
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      top: calc(70px - (100cqw - var(--layout-stage-1440)) * 0.0083333333);
      right: auto;
      left: calc(816px + (100cqw - var(--layout-stage-1440)) * 205 / 480);
      width: calc(
        180.34px + (100cqw - var(--layout-stage-1440)) * 0.0751384316
      );
      height: calc(
        356.14px + (100cqw - var(--layout-stage-1440)) * 0.1483795454
      );
    }
  }

  @media (min-width: 1920px) {
    &[data-sword="dante"] {
      top: 56px;
      right: min(
        247.2046204px,
        calc(202.3168335px + (100cqw - var(--layout-stage-1920)) * 0.070137167)
      );
      width: min(
        273.7953796px,
        calc(256.6831665px + (100cqw - var(--layout-stage-1920)) * 0.0267378324)
      );
      height: min(
        469.3635254px,
        calc(440.0282898px + (100cqw - var(--layout-stage-1920)) * 0.0458363056)
      );
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      top: 66px;
      left: min(
        1159px,
        calc(1021px + (100cqw - var(--layout-stage-1920)) * 138 / 640)
      );
      width: min(
        230.8335413px,
        calc(216.4064472px + (100cqw - var(--layout-stage-1920)) * 0.0225423346)
      );
      height: min(
        455.8529929px,
        calc(427.3621818px + (100cqw - var(--layout-stage-1920)) * 0.04451783)
      );
    }
  }

  [data-theme="vergil"] &[data-sword="dante"] {
    display: none;
  }
`;

export const Emblem = styled.div`
  display: none;
  position: absolute;
  z-index: 1;
  pointer-events: none;

  img {
    object-fit: contain;
  }

  @media (min-width: 1440px) {
    display: block;
    top: calc(380px + (100cqw - var(--layout-stage-1440)) * 52 / 480);
    right: 0;
    width: min(
      95.7px,
      calc(87px + (100cqw - var(--layout-stage-1440)) * 8.7 / 480)
    );
    height: min(
      95.7px,
      calc(87px + (100cqw - var(--layout-stage-1440)) * 8.7 / 480)
    );
  }

  @media (min-width: 1920px) {
    top: min(
      462px,
      calc(432px + (100cqw - var(--layout-stage-1920)) * 30 / 640)
    );
    width: 95.7px;
    height: 95.7px;
  }
`;
