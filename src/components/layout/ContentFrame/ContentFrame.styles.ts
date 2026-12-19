import styled from "styled-components";

import { media } from "@/styles/media";

/**
 * Shared column. Below 1280px the band keeps the section 09 insets.
 * From 1280px the frame is centered in the area beside the rail and grows
 * from 1048px to the 1680px cap. 1440 stays at 1176px.
 */
export const ContentBand = styled.div`
  padding-inline: var(--layout-inline-compact);

  ${media.from390} {
    padding-inline: var(--layout-inline-mobile);
  }

  ${media.from768} {
    padding-inline: var(--layout-inline-fluid, 40px);
  }

  ${media.from1280} {
    padding-inline: 0;
  }
`;

export const ContentFrame = styled.div`
  ${media.from1280} {
    width: calc(
      var(--layout-content-1280) + (100% - var(--layout-stage-1280)) * 0.8
    );
    max-width: var(--layout-content-1440);
    margin-inline: auto;
  }

  ${media.from1440} {
    width: calc(
      var(--layout-content-1440) + (100% - var(--layout-stage-1440)) * 304 / 480
    );
    max-width: var(--layout-content-1920);
  }

  ${media.from1920} {
    width: calc(
      var(--layout-content-1920) + (100% - var(--layout-stage-1920)) * 200 / 640
    );
    max-width: var(--layout-content-cap);
  }
`;
