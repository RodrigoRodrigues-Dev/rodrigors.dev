import Image from "next/image";

import {
  projectAction,
  projectIndexLabel,
  projectTechnologyLine,
} from "@/services/content/project-action";
import type { Project } from "@/types/content";

import {
  DesktopIndex,
  ProjectAction,
  ProjectArticle,
  ProjectBody,
  ProjectCategory,
  ProjectCopy,
  ProjectDesktopTitle,
  ProjectHeading,
  ProjectIndex,
  ProjectLink,
  ProjectMediaSlot,
  ProjectSummary,
  ProjectTech,
  ProjectThumb,
  ProjectTitle,
} from "./Projects.styles";

type ProjectRowProps = {
  project: Project;
  index: number;
};

function ProjectContent({ project, index }: ProjectRowProps) {
  const action = projectAction(project);
  const technologies = projectTechnologyLine(project);
  const imageUrl = project.media.imageUrl;
  const label = projectIndexLabel(index);

  return (
    <>
      <ProjectHeading>
        <ProjectIndex>{label}</ProjectIndex>
        <ProjectTitle>{project.title}</ProjectTitle>
      </ProjectHeading>
      <DesktopIndex aria-hidden="true">{label}</DesktopIndex>
      <ProjectBody data-media={imageUrl ? "true" : undefined}>
        {imageUrl ? (
          <ProjectThumb>
            <Image
              src={imageUrl}
              alt={project.media.imageAlt ?? ""}
              fill
              sizes="(min-width: 1280px) 320px, 154px"
            />
          </ProjectThumb>
        ) : (
          <ProjectMediaSlot aria-hidden="true" />
        )}
        <ProjectCopy>
          <ProjectCategory>{project.category}</ProjectCategory>
          <ProjectDesktopTitle>{project.title}</ProjectDesktopTitle>
          <ProjectSummary>{project.description}</ProjectSummary>
          {technologies ? <ProjectTech>{technologies}</ProjectTech> : null}
        </ProjectCopy>
      </ProjectBody>
      {action ? (
        <ProjectAction>
          {action.label} {action.external ? "↗" : "→"}
        </ProjectAction>
      ) : null}
    </>
  );
}

export function ProjectRow({ project, index }: ProjectRowProps) {
  const action = projectAction(project);

  const media = project.media.imageUrl ? "true" : "false";

  if (!action) {
    return (
      <ProjectArticle data-media={media}>
        <ProjectContent project={project} index={index} />
      </ProjectArticle>
    );
  }

  return (
    <ProjectLink
      href={action.href}
      data-media={media}
      {...(action.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      <ProjectContent project={project} index={index} />
    </ProjectLink>
  );
}
