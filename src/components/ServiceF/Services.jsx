import "./Services.css";
import HeartEmoji from "../../img/heartemoji.png";
import Humble from "../../img/humble.png";
import Glasses from "../../img/glasses.png";
import Cards from "../Cards/Cards";
import { useContext } from "react";
import { themeContext } from "../../Context";

const Services = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="services" id="Services">
      {/* Left side */}
      <div className="left">
        <span style={{ color: darkMode ? "white" : "" }}>My Awesome</span>
        <span>services</span>
        <span>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nobis odit
          <br /> culpa voluptatum voluptas ullam cupiditate nemo.
        </span>
        <button className="btn s-btn">Download CV</button>
        <div
          className="blur  s-blur1"
          style={{ backgroundColor: "#62cbe094" }}
        ></div>
      </div>

      {/* Right side */}
      <div className="right">
        <div className="class1">
          <Cards
            emoji={HeartEmoji}
            head={"Design"}
            detail={"Figma, Sketch, Adobe, Adobe x.d"}
          />
        </div>

        <div className="class2">
          <Cards
            emoji={Glasses}
            head={"Developer"}
            detail={"HTML, CSS, JavaScript, React,GO"}
          />
        </div>

        <div className="class3">
          <Cards
            emoji={Humble}
            head={"UI/UX"}
            detail={"Lorem ipsum dolor sit sit amipsum"}
          />
        </div>

        <div
          className="blur  s-blur2"
          style={{ backgroundColor: "var(--purple)" }}
        ></div>
      </div>
    </div>
  );
};
export default Services;
