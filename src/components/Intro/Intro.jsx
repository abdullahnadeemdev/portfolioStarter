import Github from "../../img/github.png";
import LinkedIn from "../../img/linkedin.png";
import Instagram from "../../img/instagram.png";
import Vector1 from "../../img/Vector1.png";
import Vector2 from "../../img/Vector2.png";
import boy from "../../img/boy.png";
import thumbup from "../../img/thumbup.png";
import Crown from "../../img/crown.png";
import glassesimoji from "../../img/glassesimoji.png";
import FloatingDiv from "../../components/floatingDiv/floatingDiv";
import "./intro.css";
import { useContext } from "react";
import { themeContext } from "../../Context";

const Intro = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="intro">
      <div className="in-left">
        <div className="in-name">
          {/* first child */}
          <span
            style={{
              color: darkMode ? "white" : "",
            }}
          >
            Hi! I Am
          </span>
          {/* second child */}
          <span>Abdullah Nadeem</span>
          {/* Third child */}

          <span>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur
            incidunt natus doloribus ab porro a sunt saepe? Ea, dolorum. Quo.
          </span>
        </div>

        <button className="btn in-btn">Hire me</button>

        <div className="in-icon">
          <a href="https://github.com/Developer095">
            <img src={Github} alt="Github" />
          </a>

          <a href="www.linkedin.com/in/abdullah-nadeem-ab075b367">
            <img src={LinkedIn} alt="LinkedIn" />
          </a>

          <a href="https://www.instagram.com/abdullah_._73/">
            <img src={Instagram} alt="Instagram" />
          </a>
        </div>
      </div>

      <div className="in-right">
        <img src={Vector1} alt="" />
        <img src={Vector2} alt="" />
        <img src={boy} alt="" />
        <img src={glassesimoji} alt="" />

        <div style={{ top: "-4%", left: "68%" }} className="floatingdiv">
          <FloatingDiv image={Crown} txt1="Web" txt2="Developer" />
        </div>

        <div style={{ top: "18rem", left: "0rem" }} className="floatingdiv">
          <FloatingDiv image={thumbup} txt1="Best Design" txt2="Award" />
        </div>
        {/* blur divs */}
        <div
          className="blur"
          style={{
            background: "#C1F5FF",
            top: "17rem",
            width: "21rem",
            height: "11rem",
            left: "-9rem",
          }}
        ></div>
      </div>
    </div>
  );
};

export default Intro;
