import styled from "styled-components";

const control = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin: 0;
  padding: var(--space-12) var(--space-24);
  border: 1px solid transparent;
  font-family: var(--font-barlow-condensed), "Arial Narrow", Arial, sans-serif;
  font-weight: 800;
  font-size: 24px;
  line-height: 28px;
  letter-spacing: 0;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  transition-property: background-color, color, border-color;
  transition-duration: var(--motion-duration-theme);
  transition-timing-function: linear;

  --button-primary-hover: #962c3c;
  --button-primary-active: #822634;

  [data-theme="vergil"] & {
    --button-primary-hover: #2c6396;
    --button-primary-active: #265682;
  }

  &[data-size="compact"] {
    font-size: 20px;
    line-height: normal;
  }

  &[data-size="hero"] {
    border-radius: 3px;
    font-size: 22px;
    letter-spacing: 0.35px;
  }

  &[data-variant="primary"] {
    background: var(--color-accent);
    color: var(--color-text-inverse);
  }

  &[data-variant="primary"]:hover {
    background: var(--button-primary-hover);
  }

  &[data-variant="primary"]:active {
    background: var(--button-primary-active);
  }

  &[data-variant="secondary"] {
    background: transparent;
    color: var(--color-text-inverse);
    border-color: var(--color-border-strong);
  }

  &[data-variant="soft"] {
    border-radius: 3px;
    background: color-mix(in srgb, var(--color-accent) 10%, transparent);
    border-color: color-mix(
      in srgb,
      var(--color-accent) 70%,
      var(--color-text-inverse)
    );
    color: var(--color-text-inverse);
  }

  [data-theme="dante"] &[data-variant="soft"] {
    background: #a731431a;
    border-color: #c06b78cc;
  }

  &[data-variant="primary"][data-size="hero"] {
    border-color: #ffffff2e;
  }
`;

export const ButtonControl = styled.button`
  ${control}
`;

export const ButtonLink = styled.a`
  ${control}
`;
