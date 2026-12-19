"use client";

import styled from "styled-components";

export const ThemeGroup = styled.div`
  display: flex;
  width: 100%;
  max-width: 280px;
  height: 44px;
  border: 1px solid var(--color-border-strong);
  background: transparent;

  @media (min-width: 768px) and (max-width: 1279px) {
    max-width: 244px;
    height: 38px;
  }

  @media (max-width: 319px) {
    flex-wrap: wrap;
    max-width: none;
    height: auto;
  }
`;

export const ThemeButton = styled.button`
  display: inline-flex;
  flex: 1 1 140px;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  min-width: 0;
  height: auto;
  align-self: stretch;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-inverse-secondary);
  font-family: var(--font-ibm-plex-mono), ui-monospace, Consolas, monospace;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0;
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1279px) {
    gap: 6px;
    font-size: 11px;
    line-height: 16px;
  }

  @media (max-width: 319px) {
    flex: 1 1 140px;
    min-height: 44px;
  }
  transition-property: background-color, color;
  transition-duration: var(--motion-duration-theme);
  transition-timing-function: linear;

  [data-theme="dante"] &[data-theme-choice="dante"],
  [data-theme="vergil"] &[data-theme-choice="vergil"] {
    background: var(--color-accent);
    color: var(--color-text-inverse);
  }
`;

export const Emblem = styled.img`
  width: 28px;
  height: 28px;
  object-fit: cover;

  @media (min-width: 768px) and (max-width: 1279px) {
    width: 24px;
    height: 24px;
  }
`;
