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
      <SkipLink href="#inicio">Pular para o conteúdo</SkipLink>
      <Header resumeUrl={resumeUrl} />
      <ChapterLayout>{children}</ChapterLayout>
      <Footer />
    </>
  );
}
