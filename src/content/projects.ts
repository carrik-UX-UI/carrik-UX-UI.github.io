export type ProjectCategory = "automation" | "ux";

export type ProjectTheme = "qualifly" | "movie" | "bakery" | "recycling" | "automation";

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  cover?: string;
  gradientTitle?: boolean;
  nextSlug: string;
  theme: ProjectTheme;
};

/**
 * Add a project by appending an entry here, putting images in public/images,
 * and registering a page component in src/pages/ProjectPage.tsx.
 */
export const projects: Project[] = [
  {
    slug: "order-paperwork",
    category: "automation",
    title: "Automated Order Paperwork Upload",
    subtitle: "RPA, Python, OCR, Selenium, Pandas",
    gradientTitle: true,
    nextSlug: "recycling-app",
    theme: "automation",
  },
  {
    slug: "chemical-compliance",
    category: "automation",
    title: "Automated Chemical Regulation Tool",
    subtitle: "Python, Data Automation, Chemical Safety",
    gradientTitle: true,
    nextSlug: "order-paperwork",
    theme: "automation",
  },
  {
    slug: "qualifly",
    category: "ux",
    title: "Edu-Tech Products For Student",
    subtitle: "Internship Project - Figma",
    cover: "images/index/QualiFly.svg",
    nextSlug: "chemical-compliance",
    theme: "qualifly",
  },
  {
    slug: "movie-theater",
    category: "ux",
    title: "Movie Theater Responsive Website",
    subtitle: "Personal Project - Adobe XD",
    cover: "images/index/Movie_theater.svg",
    nextSlug: "qualifly",
    theme: "movie",
  },
  {
    slug: "bakery-app",
    category: "ux",
    title: "Nutrient-Conscious Bakery App",
    subtitle: "Personal Project - Figma",
    cover: "images/index/Bakery_app.svg",
    nextSlug: "movie-theater",
    theme: "bakery",
  },
  {
    slug: "recycling-app",
    category: "ux",
    title: "Recycling App And Website",
    subtitle: "Personal Project - Figma",
    cover: "images/index/Recycling_app.png",
    nextSlug: "bakery-app",
    theme: "recycling",
  },
];

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug);
}
