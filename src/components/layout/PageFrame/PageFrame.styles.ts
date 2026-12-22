import styled from "styled-components";

import { media } from "@/styles/media";

export const Grid = styled.div`
  ${media.from1280} {
    margin-right: var(--layout-rail);
  }
`;

export const Stage = styled.div`
  ${media.from768} {
    container-name: stage;
    container-type: inline-size;
    --layout-inline-fluid: calc(40px + (100% - 768px) / 32);
  }

  ${media.from1024} {
    --layout-inline-fluid: calc(48px + (100% - 1024px) * 8 / 170);
  }
`;

export const MenuSlot = styled.div`
  /* Reserves the closed bar height. The menu itself is fixed and overlays. */
  height: var(--layout-chapter-bar);

  ${media.from1280} {
    display: none;
  }
`;
