import { useEffect } from "react";
import { Link } from "react-router-dom";
import { projects } from "../content/projects";
import { site } from "../content/site";
import { TypingHeadline } from "../components/TypingHeadline";
import { asset } from "../lib/asset";

export function HomePage() {
  useEffect(() => {
    document.title = site.title;
  }, []);

  const groups = [
    { label: "Automation Projects", category: "automation" as const, gap: false },
    { label: "UX/UI Projects", category: "ux" as const, gap: true },
  ];

  return (
    <div className="home">
      <TypingHeadline />
      <div className="home-section">
        {groups.map((group) => (
          <section key={group.category}>
            <h2 className={group.gap ? "section-gap" : undefined}>{group.label}</h2>
            <div className="project-grid">
              {projects
                .filter((project) => project.category === group.category)
                .map((project) => (
                  <div className="card" key={project.slug}>
                    <Link to={`/work/${project.slug}`} className="card-link">
                      {project.cover && <img className="card-img-top" src={asset(project.cover)} alt="" />}
                      <div className="card-body">
                        <h4 className={project.gradientTitle ? "card-title automation-gradient-title" : "card-title"}>
                          {project.title}
                        </h4>
                        <p className="card-subtitle">{project.subtitle}</p>
                      </div>
                    </Link>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
