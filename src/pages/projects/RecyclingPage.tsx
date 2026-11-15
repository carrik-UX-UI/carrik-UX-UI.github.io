import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";

export function RecyclingPage() {
  return (
    <>
      <div className="hero">
        <img src={asset("images/recycling_app/hero_logo.svg")} alt="Logo" className="hero_logo" />
        <img src={asset("images/recycling_app/hero_ui.svg")} alt="UI" className="hero_ui" />
        <div className="title">
          Recycling App
          <br />
          And Website
        </div>
      </div>
      <div className="brief">
        Go Green is a dedicated mobile app along with the responsive website designed to empower users in recycling and reusing resources while raising environmental awareness.
      </div>
      <h4>
        Role: <br />
        <b>Sole UXUI designer</b> &nbsp; (Personal project)
      </h4>
      <div className="division">
        <h2>Solution</h2>
        <h3>Mobile App</h3>
        <div className="solution">
          {["app1.png", "app2.png", "app3.png"].map((name) => (
            <div className="one_image_container_mobile" key={name}>
              <img src={asset(`images/recycling_app/${name}`)} alt="app" />
            </div>
          ))}
        </div>
        <h3>Responsive Website</h3>
        <div className="solution">
          <div className="one_image_container_mobile">
            <img src={asset("images/recycling_app/web1.png")} alt="app" />
          </div>
          <div className="one_image_container">
            <img src={asset("images/recycling_app/web2.png")} alt="desktop" />
          </div>
        </div>
      </div>
      <h2>Research</h2>
      <h3>Persona</h3>
      <img className="responsive-image" src={asset("images/recycling_app/persona.png")} alt="persona" />
      <h3>Competitive Audit</h3>
      <img className="responsive-image" src={asset("images/recycling_app/Competitive Audit.png")} alt="Competitive Audit" />
      <div className="text_link">
        <a href="https://docs.google.com/presentation/d/1XGGkDF9EZtgfkcS-zPxjSw3Pza_27P01eh0GZR01LYk/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
          View more detail about the project
        </a>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/bakery-app" className="button">Next Project</Link>
      </div>
    </>
  );
}
