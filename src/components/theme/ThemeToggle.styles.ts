"use client";

import styled from "styled-components";

export const ThemeGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
`;

export const ThemeButton = styled.button`
  min-height: var(--size-target);
  min-width: var(--size-target);
  padding: var(--space-8) var(--space-16);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-inverse);
  cursor: pointer;
  transition-property: background-color, color, border-color;
  transition-duration: var(--motion-duration-theme);
  transition-timing-function: linear;

  &[aria-pressed="true"] {
    background: var(--color-accent);
    color: var(--color-on-accent);
    border-color: var(--color-accent);
  }
`;
