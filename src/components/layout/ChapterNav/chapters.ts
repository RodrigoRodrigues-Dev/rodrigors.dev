export const chapters = [
  { id: "inicio", index: "00", label: "Início" },
  { id: "projetos", index: "01", label: "Projetos" },
  { id: "experiencia", index: "02", label: "Experiência" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "contato", index: "04", label: "Contato" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export function visibleChapters(showProjects: boolean) {
  return showProjects
    ? chapters
    : chapters.filter((chapter) => chapter.id !== "projetos");
}
