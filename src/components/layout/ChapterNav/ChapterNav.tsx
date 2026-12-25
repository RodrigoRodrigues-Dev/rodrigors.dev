"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import {
  Grid,
  MenuSlot,
  Stage,
} from "@/components/layout/PageFrame/PageFrame.styles";
import { visibleChapters, type ChapterId } from "./chapters";
import {
  ChapterLink,
  ChapterList,
  ChapterMenu,
  CloseButton,
  CurrentChapter,
  MenuHeader,
  MenuPanel,
  MenuPercent,
  PageMeter,
  Rail,
  RailLabel,
  RailLink,
  RailList,
  Scale,
  ScaleColumn,
  ScaleMark,
  ScaleName,
  ScaleNeedle,
  ScaleTrack,
} from "./ChapterNav.styles";

function useCurrentChapter(chapterIds: ChapterId[]) {
  const [current, setCurrent] = useState<ChapterId>("inicio");

  useEffect(() => {
    const sections = chapterIds.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [[id, element] as const] : [];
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
  }, [chapterIds]);

  return current;
}

function usePageProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function measure() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const next =
        scrollable <= 0 ? 0 : Math.round((window.scrollY / scrollable) * 100);
      setProgress(Math.min(100, Math.max(0, next)));
    }

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return progress;
}

export function ChapterLayout({
  children,
  showProjects = true,
}: {
  children: ReactNode;
  showProjects?: boolean;
}) {
  const chapters = useMemo(() => visibleChapters(showProjects), [showProjects]);
  const chapterIds = useMemo(
    () => chapters.map((chapter) => chapter.id),
    [chapters],
  );
  const current = useCurrentChapter(chapterIds);
  const progress = usePageProgress();
  const marks = Array.from({ length: 51 }, (_, index) => index * 2);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const titleId = useId();
  const active =
    chapters.find((chapter) => chapter.id === current) ?? chapters[0];
  const railIndex = Math.max(
    0,
    chapters.findIndex((chapter) => chapter.id === active.id),
  );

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
      <Stage data-stage>
        <MenuSlot>
          <ChapterMenu
            ref={menuRef}
            data-surface="dark"
            style={{ "--page-progress": `${progress}%` } as CSSProperties}
          >
            <summary ref={summaryRef}>
              <CurrentChapter>
                <span data-index>{active.index}</span>
                <span>{active.label}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 6.25L8 10.75L12.5 6.25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </CurrentChapter>
              <MenuPercent>{String(progress).padStart(3, "0")}%</MenuPercent>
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
      </Stage>
      <Rail aria-label="Capítulos" data-surface="dark">
        <RailLabel>Explorar</RailLabel>
        <RailList style={{ "--rail-index": railIndex } as CSSProperties}>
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
        <Scale aria-hidden="true">
          <ScaleName>{active.label}</ScaleName>
          <ScaleColumn>
            <ScaleTrack style={{ transform: `translateY(${progress * -9}px)` }}>
              {marks.map((mark) => {
                const major = mark % 10 === 0;

                return (
                  <ScaleMark
                    key={mark}
                    data-mark={mark}
                    data-major={major ? "true" : undefined}
                    style={{ top: mark * 9 }}
                  >
                    {major ? <b>{String(mark).padStart(2, "0")}</b> : null}
                    <i />
                  </ScaleMark>
                );
              })}
            </ScaleTrack>
            <ScaleNeedle />
          </ScaleColumn>
        </Scale>
        <PageMeter>
          <span>Página</span>
          <span>{String(progress).padStart(3, "0")}%</span>
        </PageMeter>
      </Rail>
    </Grid>
  );
}
