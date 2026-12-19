import type { ReactNode } from "react";

import { ChapterLayout } from "./ChapterNav/ChapterNav";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import { SkipLink } from "./SkipLink";

type SiteFrameProps = {
  resumeUrl: string | null;
  displayName: string;
  children: ReactNode;
};

export function SiteFrame({
  resumeUrl,
  displayName,
  children,
}: SiteFrameProps) {
  return (
    <>
      <SkipLink href="#conteudo" data-surface="dark">
        Pular para o conteúdo
      </SkipLink>
      <ChapterLayout>
        <Header resumeUrl={resumeUrl} />
        {children}
        <Footer displayName={displayName} />
      </ChapterLayout>
    </>
  );
}
