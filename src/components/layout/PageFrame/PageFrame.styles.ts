import styled from "styled-components";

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
