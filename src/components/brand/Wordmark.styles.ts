import styled from "styled-components";

export const WordmarkRoot = styled.p`
  display: flex;
  align-items: center;
  gap: var(--space-12);
  margin: 0;
  color: var(--color-text-inverse);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: clamp(1.7rem, 11vw, 94px);
  line-height: 1;
  white-space: nowrap;

  &[data-size="header"] {
    gap: 0;
    font-size: 22px;
    letter-spacing: -0.7px;
    line-height: 34.1px;
  }
`;

export const Slash = styled.span`
  color: var(--color-accent);
  font-weight: 600;
`;

export const Name = styled.span`
  font-weight: 600;
`;

export const Suffix = styled.span`
  font-weight: 400;
  opacity: 0.7;

  [data-size="header"] & {
    color: var(--color-text-muted);
    opacity: 1;
  }
`;
