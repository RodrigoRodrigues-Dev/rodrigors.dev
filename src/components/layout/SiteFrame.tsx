import type { ReactNode } from "react";

import { ChapterLayout } from "./ChapterNav";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SkipLink } from "./SkipLink";

type SiteFrameProps = {
  resumeUrl: string | null;
  children: ReactNode;
};

export function SiteFrame({ resumeUrl, children }: SiteFrameProps) {
  return (
    <>
      <SkipLink href="#inicio" data-surface="dark">
        Pular para o conteúdo
      </SkipLink>
      <ChapterLayout>
        <Header resumeUrl={resumeUrl} />
        {children}
        <Footer />
      </ChapterLayout>
    </>
  );
}
