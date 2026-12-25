import { Hero } from "@/components/sections/Hero/Hero";
import { Projects } from "@/components/sections/Projects/Projects";
import { ProjectsBreak } from "@/components/sections/ProjectsBreak/ProjectsBreak";
import { todayInSaoPaulo } from "@/services/content/dates";
import { loadHomeContent } from "@/services/content/load-home";
import { loadProjects } from "@/services/content/load-projects";
import {
  resolveHomeProjects,
  showsProjectsChapter,
} from "@/services/content/select-home-projects";
import { selectExperience } from "@/services/content/select-experience";

const placeholders = [
  ["experiencia", "Experiência"],
  ["skills", "Skills"],
  ["contato", "Contato"],
] as const;

export default async function Home() {
  const content = await loadHomeContent();
  const projects = resolveHomeProjects(await loadProjects());
  const today = todayInSaoPaulo();
  const selection = selectExperience(content.experiences, today);
  const showProjects = showsProjectsChapter(projects);

  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero
        profile={content.profile}
        selection={selection}
        today={today}
        technologies={content.openingTechnologies}
        highlights={content.openingHighlights}
        showProjectsLink={showProjects}
      />
      <ProjectsBreak />
      {showProjects ? (
        <>
          <Projects
            view={projects}
            githubUrl={content.profile.contact.github}
          />
          <ProjectsBreak id="break-after-projects" />
        </>
      ) : null}
      {placeholders.map(([id, label]) => (
        <section id={id} key={id} aria-label={label} />
      ))}
    </main>
  );
}
