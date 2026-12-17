import styled from "styled-components";

export const HeaderRoot = styled.header`
  --header-slash-end: #41131a;
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  align-items: center;
  min-height: var(--layout-header-mobile);
  padding: var(--space-8) var(--layout-inline-compact);
  background: linear-gradient(90deg, var(--color-surface), #302b30);
  border-bottom: 1px solid var(--color-border-strong);

  [data-theme="vergil"] & {
    --header-slash-end: #132b41;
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
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    min-height: var(--layout-header-desktop);
    padding: 0 var(--layout-inline-desktop);
  }
`;

export const BrandRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-width: 0;
`;

export const Brand = styled.p`
  display: flex;
  align-items: center;
  margin: 0;
  color: var(--color-text-inverse);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.7px;
  line-height: 34.1px;
  white-space: nowrap;
`;

export const BrandSuffix = styled.span`
  color: var(--color-text-muted);
  font-weight: 400;
`;

export const HeaderLinks = styled.nav`
  display: flex;
  justify-content: flex-end;
  gap: var(--space-24);
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: 14px;
  line-height: 24px;

  a {
    color: inherit;
    text-decoration: none;
  }

  @media (max-width: 1279px) {
    a[data-kind="contact"] {
      display: none;
    }
  }
`;

export const SelectorSlot = styled.div`
  display: flex;
  justify-content: center;
  margin-top: var(--space-8);

  @media (min-width: 1280px) {
    margin-top: 0;
  }
`;
