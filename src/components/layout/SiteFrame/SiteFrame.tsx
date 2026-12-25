import type { ReactNode } from "react";

import { ChapterLayout } from "@/components/layout/ChapterNav/ChapterNav";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";

type SiteFrameProps = {
  resumeUrl: string | null;
  displayName: string;
  showProjects?: boolean;
  children: ReactNode;
};

export function SiteFrame({
  resumeUrl,
  displayName,
  showProjects = true,
  children,
}: SiteFrameProps) {
  return (
    <>
      <SkipLink href="#conteudo" data-surface="dark">
        Pular para o conteúdo
      </SkipLink>
      <ChapterLayout showProjects={showProjects}>
        <Header resumeUrl={resumeUrl} />
        {children}
        <Footer displayName={displayName} />
      </ChapterLayout>
    </>
  );
}
