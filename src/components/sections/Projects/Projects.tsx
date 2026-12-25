import { publicHttpsUrl } from "@/services/content/map-project";
import type { HomeProjectsView } from "@/services/content/select-home-projects";

import { ProjectRow } from "./ProjectRow";
import {
  MoreCopy,
  MoreLink,
  MoreProjects,
  ProjectItem,
  ProjectList,
  ProjectsBand,
  ProjectsFrame,
  ProjectsSection,
  SectionEyebrow,
  SectionHeader,
  SectionHeading,
  SectionIndex,
  SectionLead,
  SectionTitle,
  Unavailable,
  UnavailableAction,
  UnavailableEyebrow,
  UnavailableTitle,
} from "./Projects.styles";

type ProjectsProps = {
  view: HomeProjectsView;
  githubUrl: string | null;
};

export function Projects({ view, githubUrl }: ProjectsProps) {
  if (view.kind === "hidden") {
    return null;
  }

  const github = publicHttpsUrl(githubUrl);

  return (
    <ProjectsSection id="projetos" aria-labelledby="projetos-titulo">
      <ProjectsBand>
        <ProjectsFrame data-content-frame>
          <SectionHeader>
            <SectionIndex aria-hidden="true">01</SectionIndex>
            <SectionHeading>
              <SectionEyebrow>Código em prática</SectionEyebrow>
              <SectionTitle id="projetos-titulo">
                Projetos selecionados
              </SectionTitle>
            </SectionHeading>
            <SectionLead>
              Interfaces, decisões e código. Conheça o processo de cada projeto.
            </SectionLead>
          </SectionHeader>
          {view.kind === "unavailable" ? (
            <Unavailable>
              <UnavailableEyebrow>Projetos indisponíveis</UnavailableEyebrow>
              <UnavailableTitle>Tente novamente</UnavailableTitle>
              <UnavailableAction href="/#projetos">
                Recarregar projetos ↻
              </UnavailableAction>
            </Unavailable>
          ) : (
            <>
              <ProjectList>
                {view.items.map((project, index) => (
                  <ProjectItem key={project.id}>
                    <ProjectRow project={project} index={index} />
                  </ProjectItem>
                ))}
              </ProjectList>
              {github ? (
                <MoreProjects>
                  <MoreCopy>
                    Outros experimentos e código no meu GitHub.
                  </MoreCopy>
                  <MoreLink
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explorar repositórios <span aria-hidden="true">↗</span>
                  </MoreLink>
                </MoreProjects>
              ) : null}
            </>
          )}
        </ProjectsFrame>
      </ProjectsBand>
    </ProjectsSection>
  );
}
