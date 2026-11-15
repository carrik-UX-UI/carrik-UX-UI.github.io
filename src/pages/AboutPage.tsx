import { useEffect } from "react";
import { site } from "../content/site";

export function AboutPage() {
  useEffect(() => {
    document.title = "About me";
  }, []);

  return (
    <div className="about-page">
      <div className="about">
        <h1>About Me</h1>
        {site.resumeUrl && (
          <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="button">
            Resume
          </a>
        )}
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="button">
          LinkedIn
        </a>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="button">
          Github
        </a>
        <a href={`mailto:${site.email}`} className="button">
          Contact Me
        </a>
      </div>
      <div className="description">
        {site.about.map((paragraph, index) => (
          <p key={paragraph}>
            {paragraph}
            {index === site.about.length - 1 && (
              <>
                {" "}
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  (check my GitHub repository)
                </a>
              </>
            )}
          </p>
        ))}
      </div>
    </div>
  );
}
