import styled from "styled-components";

import {
  ContentBand,
  ContentFrame,
} from "@/components/layout/ContentFrame/ContentFrame.styles";
import { media } from "@/styles/media";

export const ProjectsBand = styled(ContentBand)`
  background: var(--color-background);
`;

export const ProjectsFrame = styled(ContentFrame)``;

export const ProjectsSection = styled.section`
  padding-block: 24px 17px;
  background: var(--color-background);
  color: var(--color-text-primary);

  ${media.from1280} {
    padding-block: 20px 17px;
  }
`;

export const SectionHeader = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--space-16);
  align-items: start;

  ${media.from768} {
    column-gap: 25px;
  }

  ${media.from1280} {
    grid-template-columns: auto minmax(0, 1fr) minmax(180px, 282px);
    align-items: center;
  }
`;

export const SectionIndex = styled.p`
  margin: 0;
  font-family: var(--font-cormorant), Georgia, "Times New Roman", serif;
  font-weight: 500;
  font-size: 64px;
  line-height: 1;
  letter-spacing: -3px;
  color: var(--color-accent);

  ${media.below320} {
    font-size: 48px;
  }

  ${media.from768} {
    font-size: 72px;
  }

  ${media.from1280} {
    width: 84px;
    font-size: 80px;
    line-height: 80px;
    letter-spacing: -4px;
  }
`;

export const SectionHeading = styled.div`
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const SectionEyebrow = styled.p`
  margin: 0;
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 20px;
  letter-spacing: 1.25px;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const SectionTitle = styled.h2`
  margin: 8px 0 0;
  font-family: var(--font-barlow-condensed), "Arial Narrow", Arial, sans-serif;
  font-weight: 800;
  font-size: clamp(32px, 8vw, 42px);
  line-height: 0.96;
  letter-spacing: 0.2px;
  text-transform: uppercase;
  overflow-wrap: anywhere;

  ${media.below320} {
    font-size: 26px;
  }

  ${media.from768} {
    margin-top: 5px;
    font-size: 48px;
    line-height: 0.96;
  }

  ${media.from1280} {
    font-size: 58px;
    line-height: 55.68px;
  }
`;

export const SectionLead = styled.p`
  display: none;
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  color: var(--color-text-secondary);

  ${media.from1280} {
    display: block;
  }
`;

export const ProjectList = styled.ul`
  margin: 24px 0 0;
  padding: 0;
  list-style: none;

  ${media.from1280} {
    margin-top: 36px;
  }
`;

export const ProjectItem = styled.li`
  border-top: 1px solid var(--color-border);
`;

const rowLayout = `
  display: grid;
  gap: 12px 16px;
  padding-block: 18px 20px;
  color: inherit;
  text-decoration: none;

  ${media.from1280} {
    grid-template-columns: 40px 320px minmax(0, 1fr) auto;
    gap: 24px;
    align-items: center;
    min-height: 240px;
    padding-block: 20px;
  }
`;

export const ProjectLink = styled.a`
  ${rowLayout}

  &:hover,
  &:focus-visible {
    color: inherit;
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus-on-light);
    outline-offset: 2px;
  }
`;

export const ProjectArticle = styled.article`
  ${rowLayout}
`;

export const ProjectIndex = styled.span`
  font-family: var(--font-cormorant), Georgia, "Times New Roman", serif;
  font-weight: 500;
  font-size: 28px;
  line-height: 1.15;
  color: var(--color-accent);

  ${media.from1280} {
    font-size: 38px;
    align-self: center;
  }
`;

export const DesktopIndex = styled(ProjectIndex)`
  display: none;

  ${media.from1280} {
    display: block;
  }
`;

export const ProjectHeading = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  min-width: 0;

  ${media.from1280} {
    display: none;
  }
`;

export const ProjectTitle = styled.h3`
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: var(--font-barlow-condensed), "Arial Narrow", Arial, sans-serif;
  font-weight: 800;
  font-size: 28px;
  line-height: 1.15;
  text-transform: uppercase;

  ${media.below320} {
    font-size: 22px;
  }

  ${media.from1280} {
    display: block;
    font-size: 34px;
    line-height: 41px;
  }
`;

export const ProjectDesktopTitle = styled(ProjectTitle)`
  display: none;

  ${media.from1280} {
    display: block;
  }
`;

export const ProjectBody = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  align-items: center;

  &[data-media="true"] {
    grid-template-columns: 154px minmax(0, 1fr);
  }

  ${media.from1280} {
    display: contents;
  }
`;

export const ProjectMediaSlot = styled.span`
  display: none;

  ${media.from1280} {
    display: block;
    width: 320px;
    height: 200px;
  }
`;

export const ProjectThumb = styled.span`
  position: relative;
  display: block;
  width: 154px;
  height: 108px;
  overflow: hidden;
  background: var(--color-border);

  img {
    object-fit: cover;
  }

  ${media.from1280} {
    width: 320px;
    height: 200px;
  }
`;

export const ProjectCopy = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-wrap: anywhere;
`;

export const ProjectCategory = styled.span`
  display: none;
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 17px;
  text-transform: uppercase;
  color: var(--color-text-secondary);

  ${media.from1280} {
    display: block;
  }
`;

export const ProjectSummary = styled.span`
  font-size: 15px;
  line-height: 1.25;
  color: var(--color-text-secondary);

  ${media.from1280} {
    font-size: 17px;
    line-height: 20px;
  }
`;

export const ProjectTech = styled.span`
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 12px;
  line-height: 17px;
  text-transform: uppercase;
  color: var(--color-text-secondary);

  ${media.from1280} {
    font-size: 14px;
    line-height: 18px;
  }
`;

export const ProjectAction = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: var(--size-target);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-weight: 600;
  font-size: 15px;
  line-height: 18px;
  text-transform: uppercase;
  color: var(--color-accent);

  ${media.from1280} {
    width: 174px;
    justify-content: flex-start;
  }
`;

export const MoreProjects = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-12);
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);

  ${media.from768} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-24);
    margin-top: 35px;
  }
`;

export const MoreCopy = styled.p`
  display: none;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 13px;
  line-height: 20px;
  color: var(--color-text-secondary);

  ${media.from768} {
    display: block;
  }
`;

export const MoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: var(--size-target);
  font-size: 13px;
  line-height: 20px;
  color: var(--color-text-secondary);
  text-decoration: none;

  &:hover {
    color: var(--color-accent);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus-on-light);
    outline-offset: 2px;
  }
`;

export const Unavailable = styled.div`
  margin-top: 36px;
  padding-block: 24px;
  border-top: 1px solid var(--color-border);
`;

export const UnavailableEyebrow = styled.p`
  margin: 0;
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 20px;
  letter-spacing: 1.25px;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const UnavailableTitle = styled.p`
  margin: 12px 0 0;
  font-family: var(--font-barlow-condensed), "Arial Narrow", Arial, sans-serif;
  font-weight: 800;
  font-size: 34px;
  line-height: 1.1;
  text-transform: uppercase;
`;

export const UnavailableAction = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: var(--size-target);
  margin-top: 16px;
  font-weight: 600;
  font-size: 15px;
  text-transform: uppercase;
  color: var(--color-accent);
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid var(--color-focus-on-light);
    outline-offset: 2px;
  }
`;
