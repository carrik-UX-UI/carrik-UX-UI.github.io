import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";

export function QualiflyPage() {
  return (
    <>
      <div className="hero">
        <img src={asset("images/Qualifly/hero_logo.svg")} alt="Logo" className="hero_logo" />
        <img src={asset("images/Qualifly/hero_ui.png")} alt="UI" className="hero_ui" />
        <div className="title">Edu Tech Products</div>
      </div>
      <div className="brief">
        QualiFly is a pioneering company leveraging advanced technologies, including AI-generative tools, to provide students with personalized practice and facilitate adaptive learning.
      </div>
      <h3>
        Role: <b>UXUI designer</b>
      </h3>
      <p className="description">
        I played a pivotal role in leading the end-to-end design of various educational technology prototypes, conducting user interviews to enhance product usability, analyzing market competitors, and designing a promotional brochure.
      </p>
      <div className="division">
        <div className="section">
          <h2>1.Refine current feature</h2>
          <div className="box">
            <img className="left_img" src={asset("images/Qualifly/Result_slip.svg")} alt="result slip" />
            <p className="explain">
              I work with the product manager to devise an effective method for showcasing student results, involving multiple iterations through discussions and remakes to achieve the desired outcome.
            </p>
          </div>
        </div>
      </div>
      <div className="section">
        <h2>2.Promotional material</h2>
        <div className="box">
          <p className="explain">
            In collaboration with the marketing team, I provided assistance in redesigning the brochure layout and made contributions to the creation of concept UI designs for the company's fundraising purposes.
          </p>
          <img className="down_img" src={asset("images/Qualifly/brochure.svg")} alt="brochure" />
        </div>
      </div>
      <div className="division">
        <div className="section">
          <h2>3.Gami-learn </h2>
          <div className="box">
            <p className="explain">
              To make the platform more engaging and enjoyable, I implemented gamification elements to enhance the user experience. By leveraging AI image generation and Figma, I created a cost-effective and straightforward prototype. During UX interviews, primary students responded positively to the concept, providing valuable feedback.
            </p>
          </div>
          <div className="two_img">
            <img src={asset("images/Qualifly/game_1.png")} alt="game_1" />
            <img src={asset("images/Qualifly/game_2.png")} alt="game_2" />
          </div>
        </div>
      </div>
      <div className="section">
        <h2>4.Q- writer AI</h2>
        <div className="box">
          <p className="explain">
            In the development of Q-writer AI, a writing tutor AI product, I played a key role in leading the end-to-end UX/UI design process. Collaborating closely with the product manager and other colleagues, we successfully created a user-friendly interface that utilizes generative AI to enhance students' writing skills.
          </p>
        </div>
        <div className="two_img">
          <img src={asset("images/Qualifly/Writer_1.png")} alt="Writer_1" />
          <img src={asset("images/Qualifly/Writer_2.png")} alt="Writer_2" />
        </div>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/chemical-compliance" className="button">
          Next Project
        </Link>
      </div>
    </>
  );
}
