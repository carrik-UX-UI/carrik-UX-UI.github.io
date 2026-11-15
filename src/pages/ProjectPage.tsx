import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject } from "../content/projects";
import { site } from "../content/site";
import { BackToTop } from "../components/BackToTop";
import { BakeryPage } from "./projects/BakeryPage";
import { ChemicalPage } from "./projects/ChemicalPage";
import { MovieTheaterPage } from "./projects/MovieTheaterPage";
import { PaperworkPage } from "./projects/PaperworkPage";
import { QualiflyPage } from "./projects/QualiflyPage";
import { RecyclingPage } from "./projects/RecyclingPage";

const pages = {
  qualifly: QualiflyPage,
  "movie-theater": MovieTheaterPage,
  "bakery-app": BakeryPage,
  "recycling-app": RecyclingPage,
  "order-paperwork": PaperworkPage,
  "chemical-compliance": ChemicalPage,
};

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  const Page = slug ? pages[slug as keyof typeof pages] : undefined;

  useEffect(() => {
    document.title = project ? `${project.title} | ${site.name}` : site.title;
  }, [project]);

  if (!project || !Page) {
    return (
      <div className="not-found">
        <h1>Project not found</h1>
        <p>
          <Link to="/">Back to the portfolio</Link>
        </p>
      </div>
    );
  }

  return (
    <article className={`case-study case-${project.theme}`}>
      <Page />
      <BackToTop />
    </article>
  );
}
