import styled from "styled-components";

export const SkipLink = styled.a`
  position: absolute;
  left: var(--space-16);
  top: var(--space-16);
  z-index: var(--z-skip-link);
  padding: var(--space-8) var(--space-16);
  background: var(--color-surface);
  color: var(--color-text-inverse);
  transform: translateY(-150%);

  &:focus {
    transform: none;
  }
`;
