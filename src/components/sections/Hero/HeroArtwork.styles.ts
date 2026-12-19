import styled from "styled-components";

import { media } from "@/styles/media";

export const Sword = styled.div`
  display: none;
  position: absolute;
  z-index: 1;
  opacity: 0.92;
  pointer-events: none;

  img {
    object-fit: contain;
  }

  ${media.from768} {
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

  ${media.from1024} {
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

  ${media.from1280} {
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

  ${media.from1440} {
    &[data-sword="dante"] {
      top: calc(62px - (100cqw - var(--layout-stage-1440)) / 80);
      right: calc(146px + (100cqw - var(--layout-stage-1440)) * 0.1173267365);
      width: calc(214px + (100cqw - var(--layout-stage-1440)) * 0.0889232635);
      height: calc(367px + (100cqw - var(--layout-stage-1440)) * 0.1521422704);
    }

    [data-theme="vergil"] &[data-sword="vergil"] {
      top: calc(70px - (100cqw - var(--layout-stage-1440)) / 120);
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

  ${media.from1920} {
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

  ${media.from1440} {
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

  ${media.from1920} {
    top: min(
      462px,
      calc(432px + (100cqw - var(--layout-stage-1920)) * 30 / 640)
    );
    width: 95.7px;
    height: 95.7px;
  }
`;
