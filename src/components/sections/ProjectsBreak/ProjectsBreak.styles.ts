import styled from "styled-components";

export const ProjectsBreakRoot = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  height: 94px;
  background: var(--color-background);

  &::before {
    content: "";
    position: absolute;
    /* Fluid brush; 8/14 keeps the original overlap ratio vs height. */
    top: calc(clamp(14px, 2.64vw, 38px) * -8 / 14);
    right: 0;
    left: 0;
    height: clamp(14px, 2.64vw, 38px);
    background: var(--color-background);
    clip-path: polygon(
      0 56%,
      6% 43%,
      4% 60%,
      16% 46%,
      12% 59%,
      25% 46%,
      19% 48%,
      34% 38%,
      31% 52%,
      44% 30%,
      40% 50%,
      47% 36%,
      45% 50%,
      56% 21%,
      53% 40%,
      67% 27%,
      61% 47%,
      77% 42%,
      74% 54%,
      85% 40%,
      80% 55%,
      96% 42%,
      93% 54%,
      100% 45%,
      100% 100%,
      0 100%
    );
  }

  i {
    width: 31%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--color-accent));
    opacity: 0.55;
    list-style: none;
  }

  i:last-of-type {
    transform: rotate(180deg);
  }

  img[data-orb="dante"] {
    width: 42px;
    height: auto;
    position: relative;
    z-index: 1;
  }

  img[data-orb="vergil"] {
    width: 51px;
    height: auto;
    position: relative;
    z-index: 1;
  }

  [data-theme="dante"] & img[data-orb="vergil"] {
    display: none;
  }

  [data-theme="vergil"] & img[data-orb="dante"] {
    display: none;
  }
`;
