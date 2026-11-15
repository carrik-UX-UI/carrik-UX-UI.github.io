import { site } from "../content/site";
import { asset } from "../lib/asset";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer_description">{site.footer}</div>
      <div>
        <span>
          <img src={asset("images/index/github_icon.svg")} alt="GitHub" width="18" height="18" style={{ verticalAlign: "middle" }} />{" "}
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </span>
        {" | "}
        <span>
          <img src={asset("images/index/LinkedIn_icon.svg")} alt="LinkedIn" width="18" height="18" style={{ verticalAlign: "middle" }} />{" "}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
        </span>
        {" | "}
        <span>
          <img src={asset("images/index/email_icon.svg")} alt="Email" width="18" height="18" style={{ verticalAlign: "middle" }} />{" "}
          <a href={`mailto:${site.email}`} aria-label="Email">Email</a>
        </span>
        .
      </div>
    </footer>
  );
}
