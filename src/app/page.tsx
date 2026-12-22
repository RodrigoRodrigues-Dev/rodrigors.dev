import { Hero } from "@/components/sections/Hero/Hero";
import { ProjectsBreak } from "@/components/sections/ProjectsBreak/ProjectsBreak";
import { todayInSaoPaulo } from "@/services/content/dates";
import { loadHomeContent } from "@/services/content/load-home";
import { selectExperience } from "@/services/content/select-experience";

const placeholders = [
  ["projetos", "Projetos"],
  ["experiencia", "Experiência"],
  ["skills", "Skills"],
  ["contato", "Contato"],
] as const;

export default async function Home() {
  const content = await loadHomeContent();
  const today = todayInSaoPaulo();
  const selection = selectExperience(content.experiences, today);

  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero
        profile={content.profile}
        selection={selection}
        today={today}
        technologies={content.openingTechnologies}
        highlights={content.openingHighlights}
      />
      <ProjectsBreak />
      {placeholders.map(([id, label]) => (
        <section id={id} key={id} aria-label={label} />
      ))}
    </main>
  );
}
