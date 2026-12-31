import { portfolioData, type Project } from "@/constants/portfolioData";

const FEATURED_PROJECT_IDS = [
  "1016", // SUUL
  "1015", // FiloDesk
  "1014", // Yetiş Ajans
];

export type PortfolioCardProject = {
  id: string | number;
  slug: string;
  title: string;
  description: string;
  category: string;
  type: string;
  technologies: string[];
  image: string;
  coverImage?: string;
};

export function getProjectsByLocale(locale: string): Project[] {
  return (
    portfolioData[locale as keyof typeof portfolioData] || portfolioData.en
  );
}

export function mapProjectsToCards(
  projects: Project[],
): PortfolioCardProject[] {
  return projects.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.title,
    description: project.description,
    category: project.category,
    type: project.type,
    technologies: project.technologies ?? [],
    image:
      project.coverImage?.trim() || project.images?.[0] || "/placeholder.svg",
    coverImage:
      project.coverImage?.trim() || project.images?.[0] || "/placeholder.svg",
  }));
}

export function getPortfolioCardProjects(
  locale: string,
): PortfolioCardProject[] {
  return mapProjectsToCards(getProjectsByLocale(locale));
}

export function getPortfolioPreviewProjects(
  locale: string,
  limit = 3,
): PortfolioCardProject[] {
  const projects = getPortfolioCardProjects(locale);

  return FEATURED_PROJECT_IDS.map((id) =>
    projects.find((project) => String(project.id) === id),
  )
    .filter((project): project is PortfolioCardProject => project !== undefined)
    .slice(0, limit);
}
