import styled from "styled-components";

export const HeroSection = styled.section`
  position: relative;
  padding: var(--space-32) var(--layout-inline-compact) var(--space-40);
  background: linear-gradient(90deg, var(--color-surface), #302b30);
  color: var(--color-text-inverse);

  [data-theme="vergil"] & {
    background: linear-gradient(
      90deg,
      var(--color-surface),
      var(--color-surface-raised)
    );
  }

  @media (min-width: 390px) {
    padding-inline: var(--layout-inline-mobile);
  }

  @media (min-width: 1280px) {
    padding: 42px var(--layout-inline-desktop) var(--space-40);
  }
`;

export const Title = styled.p`
  margin: 0;
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 1.25rem;
  font-weight: 500;
  line-height: normal;

  @media (min-width: 1280px) {
    font-size: 26px;
  }
`;

export const Name = styled.h1`
  margin: var(--space-16) 0 0;
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: clamp(1.75rem, 4vw, 36px);
  font-weight: 500;
  line-height: normal;
`;

export const Description = styled.p`
  max-width: 65ch;
  margin: var(--space-12) 0 0;
  color: var(--color-text-inverse-secondary);
  font-size: 1rem;
  line-height: normal;

  @media (min-width: 1280px) {
    font-size: 20px;
  }
`;

export const Employment = styled.p`
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin: var(--space-16) 0 0;
  color: var(--color-text-inverse-secondary);
  font-size: 16px;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-16);
  margin-top: var(--space-16);
`;

export const Summary = styled.div`
  display: grid;
  gap: var(--space-24);
  margin-top: var(--space-32);
  padding-top: var(--space-24);
  border-top: 1px solid var(--color-border-strong);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1280px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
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
  font-family: var(--font-ibm-plex-mono), ui-monospace, monospace;
  font-size: 13px;
  line-height: 20px;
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
  line-height: 24px;
`;

export const Sword = styled.div`
  display: none;

  @media (min-width: 1280px) {
    display: block;
    position: absolute;
    top: 62px;
    right: var(--layout-inline-desktop);
    width: 214px;
    pointer-events: none;
  }
`;
