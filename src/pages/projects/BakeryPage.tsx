import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";

const solutions = [
  { src: "images/bakery_app/product_highfi 1.png", alt: "product_highfi", text: "The app provides nutrition labels allowing users to pick up the products they want easily. Users can apply these labels to filter for further selection." },
  { src: "images/bakery_app/nutrition_product_highfi 1.png", alt: "nutrition_product_highfi", text: "The information separation of content and nutrition makes it less busy and more organized. And it enables the users to get the information with less effort." },
  { src: "images/bakery_app/cart_highfi 1.png", alt: "cart_highfi", text: "The shopping cart only provides a checkout function but also nutrition calculation for chosen products." },
  { src: "images/bakery_app/Nutrition_summary_highfi 1.png", alt: "Nutrition_summary_highfi", text: "The pie chart and bar chart illustrates the summary nutrition information of chosen product intuitively." },
];

export function BakeryPage() {
  return (
    <>
      <div className="hero">
        <img src={asset("images/bakery_app/hero.svg")} alt="Hero" />
        <img className="title" src={asset("images/bakery_app/hero_title.svg")} alt="Nutrient-conscious bakery" />
      </div>
      <div className="brief">A bakery app with nutrition preview features, which can help customer easily choose product base on their nutrition need.</div>
      <h4>
        Role: <br />
        <b>Sole UXUI designer</b> &nbsp; (Personal project)
      </h4>
      <h3>Challenge:</h3>
      <div className="description">Massive nutrition information for the products in bakery and cumbersome calculation of nutrition intake.</div>
      <div className="division">
        <h2>Research</h2>
        <div className="description">I interviewed 4 participants with list of questions to understand the user's need and expectations</div>
        <h3>Pain points:</h3>
        <img className="responsive-image" src={asset("images/bakery_app/pain_points.png")} alt="pain points" />
        <h3>Persona:</h3>
        <img className="responsive-image" src={asset("images/bakery_app/Persona.png")} alt="Persona" />
      </div>
      <h2>Process</h2>
      <h3>Brainstorm</h3>
      <img className="responsive-image" src={asset("images/bakery_app/paper_wireframes.png")} alt="wireframe" />
      <h3>Low-fidelity prototypes</h3>
      <img className="responsive-image" src={asset("images/bakery_app/low-fi prototypes.png")} alt="low-fi prototypes" />
      <h3>Usability study</h3>
      <div className="description">I did two round usability study, one for the low-fidelity prototype, the other for the mockup. Find the opportunity to improve the product</div>
      <div className="division">
        <h2>Solution</h2>
        <div className="section">
          {solutions.map((item) => (
            <div className="box" key={item.src}>
              <img src={asset(item.src)} alt={item.alt} />
              <div className="explain">
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text_link">
        <a href="https://docs.google.com/presentation/d/1-gcRNPuvR4duDs2maCt_d5fUBlQ_VQx_bpFAO5Df-3w/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
          View more detail about the project
        </a>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/movie-theater" className="button">Next Project</Link>
      </div>
    </>
  );
}
