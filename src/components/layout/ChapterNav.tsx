"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { chapters, type ChapterId } from "./chapters";
import {
  ChapterLink,
  ChapterList,
  ChapterMenu,
  CloseButton,
  Grid,
  MenuHeader,
  MenuPanel,
  MenuSlot,
  Rail,
  RailLink,
  RailList,
} from "./ChapterNav.styles";

function useCurrentChapter() {
  const [current, setCurrent] = useState<ChapterId>("inicio");

  useEffect(() => {
    const sections = chapters.flatMap((chapter) => {
      const element = document.getElementById(chapter.id);
      return element ? [[chapter.id, element] as const] : [];
    });

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) => right.intersectionRatio - left.intersectionRatio,
          )[0];

        if (!visible) {
          return;
        }

        const match = sections.find(
          ([, element]) => element === visible.target,
        );

        if (match) {
          setCurrent(match[0]);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    for (const [, element] of sections) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return current;
}

export function ChapterLayout({ children }: { children: ReactNode }) {
  const current = useCurrentChapter();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const titleId = useId();
  const active =
    chapters.find((chapter) => chapter.id === current) ?? chapters[0];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menuRef.current?.open) {
        return;
      }

      menuRef.current.open = false;
      summaryRef.current?.focus();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }

    summaryRef.current?.focus();
  }

  return (
    <Grid>
      <div>
        <MenuSlot>
          <ChapterMenu ref={menuRef}>
            <summary ref={summaryRef}>
              {active.index} {active.label}
            </summary>
            <MenuPanel>
              <MenuHeader>
                <p id={titleId}>Ir para</p>
                <CloseButton
                  type="button"
                  aria-label="Fechar menu"
                  onClick={closeMenu}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 4.5L13.5 13.5M4.5 13.5L13.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.125"
                      strokeLinecap="round"
                    />
                  </svg>
                </CloseButton>
              </MenuHeader>
              <ChapterList aria-labelledby={titleId}>
                {chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <ChapterLink
                      href={`#${chapter.id}`}
                      aria-current={chapter.id === current ? "true" : undefined}
                      onClick={closeMenu}
                    >
                      <span>{chapter.index}</span>
                      {chapter.label}
                    </ChapterLink>
                  </li>
                ))}
              </ChapterList>
            </MenuPanel>
          </ChapterMenu>
        </MenuSlot>
        {children}
      </div>
      <Rail aria-label="Capítulos">
        <RailList>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <RailLink
                href={`#${chapter.id}`}
                aria-current={chapter.id === current ? "true" : undefined}
              >
                <span>{chapter.index}</span>
                {chapter.label}
              </RailLink>
            </li>
          ))}
        </RailList>
      </Rail>
    </Grid>
  );
}
