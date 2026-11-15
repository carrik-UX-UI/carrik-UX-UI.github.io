import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";

const frames = [
  { href: "https://xd.adobe.com/view/264a94d9-b780-4221-8346-7232da5eea95-7319/?fullscreen", label: "Desktop version", src: "images/movie_theater/desktop/Web 1366 – 1.png", alt: "web1", mobile: false },
  { href: "https://xd.adobe.com/view/95a90ffa-f2e1-4a5a-864a-74cab3437039-c0fa/?fullscreen", label: "Mobile version", src: "images/movie_theater/mobile/m1.png", alt: "mobile 1", mobile: true },
  { src: "images/movie_theater/desktop/Web 1366 – 3.png", alt: "web3", mobile: false },
  { src: "images/movie_theater/mobile/m3.png", alt: "mobile 3", mobile: true },
  { src: "images/movie_theater/desktop/Web 1366 – 4.png", alt: "web4", mobile: false },
  { src: "images/movie_theater/mobile/m4.png", alt: "mobile 4", mobile: true },
  { src: "images/movie_theater/desktop/Web 1366 – 7.png", alt: "web7", mobile: false },
  { src: "images/movie_theater/mobile/m9.png", alt: "mobile 7", mobile: true },
];

export function MovieTheaterPage() {
  return (
    <>
      <div className="hero">
        <img src={asset("images/movie_theater/hero_logo.svg")} alt="Logo" className="hero_logo" />
        <img src={asset("images/movie_theater/hero_ui.svg")} alt="UI" className="hero_ui" />
        <div className="title">Movie Theater Website</div>
      </div>
      <div className="brief">An responsive movie theater website which enable user to reserve seats smoothly for the movie they like.</div>
      <h4>
        Role: <br />
        <b>Sole UXUI designer</b> &nbsp; (Personal project)
      </h4>
      <h3>Challenge:</h3>
      <div className="description">Create a smooth reservation flow and information rearrangement across the different sizes of screens for the optimal browsing experience.</div>
      <div className="division">
        <h2>Research</h2>
        <div className="description">I interviewed 3 participants with list of questions to understand the user’s need and expectations for ticket purchasing in a movie theater website.</div>
        <h3>Pain points:</h3>
        <img className="responsive-image" src={asset("images/movie_theater/painpoints.png")} alt="pain points" />
        <h3>Persona:</h3>
        <img className="responsive-image" src={asset("images/movie_theater/Persona.png")} alt="Persona" />
      </div>
      <h2>Process</h2>
      <h3>Brainstorm</h3>
      <img className="responsive-image" src={asset("images/movie_theater/wireframe.png")} alt="wireframe" />
      <h3>Low-fidelity prototypes</h3>
      <img className="responsive-image" src={asset("images/movie_theater/low-fi.png")} alt="low-fi prototypes" />
      <h3>Usability study</h3>
      <div className="description">I did two round usability study, one for the low-fidelity prototype, the other for the mockup. Find the opportunity to improve the product</div>
      <div className="division">
        <h2>Solution</h2>
        <div className="solution">
          {frames.map((frame) => (
            <div className="section" key={frame.src}>
              {frame.href && (
                <a href={frame.href} target="_blank" rel="noopener noreferrer">
                  <p className="project_link">{frame.label}</p>
                </a>
              )}
              <div className={frame.mobile ? "one_image_container_mobile" : "one_image_container"}>
                <img src={asset(frame.src)} alt={frame.alt} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text_link">
        <a href="https://docs.google.com/presentation/d/1seaCRWqR_G-Q0co6v3vIE_tWhNc9Wjb6wSbE7VrD4CQ/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
          View more detail about the project
        </a>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/qualifly" className="button">Next Project</Link>
      </div>
    </>
  );
}
