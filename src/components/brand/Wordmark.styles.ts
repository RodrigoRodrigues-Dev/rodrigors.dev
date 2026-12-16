import styled from "styled-components";

export const WordmarkRoot = styled.p`
  display: flex;
  align-items: center;
  margin: 0;
  color: var(--color-text-inverse);
  font-family: var(--font-barlow), Arial, Helvetica, sans-serif;
  font-size: clamp(1.75rem, 8vw, 3.5rem);
  line-height: 1;
  white-space: nowrap;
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
`;
