import "./Works.css";
import Fiverr from "../../img/fiverr.png";
import Upwork from "../../img/Upwork.png";
import Amazon from "../../img/amazon.png";
import Shopify from "../../img/Shopify.png";
import Facebook from "../../img/Facebook.png";

import { useContext } from "react";
import { themeContext } from "../../Context";

const Works = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="works">
      {/* Left side */}
      <div className="left">
        <span style={{ color: darkMode ? "white" : "" }}>
          Works for All these
        </span>
        <span>Brands & Clients</span>
        <span>
          Lorem, ipsum dolor sit amet consectetur <br /> adipisicing elit. Nobis
          odit
          <br /> culpa voluptatum voluptas ullam cupiditate nemo.
          <br />
          Lorem, ipsum dolor sit amet consectetur
        </span>
        <button className="btn s-btn">Hire me</button>
        <div
          className="blur  s-blur1"
          style={{ backgroundColor: "#62cbe094" }}
        ></div>
      </div>

      {/* right side */}

      <div className="right">
        <div className="w-mainC">
          <div className="w-secC">
            <img src={Upwork} alt="" />
          </div>

          <div className="w-secC">
            <img src={Fiverr} alt="" />
          </div>

          <div className="w-secC">
            <img src={Amazon} alt="" />
          </div>

          <div className="w-secC">
            <img src={Shopify} alt="" />
          </div>

          <div className="w-secC">
            <img src={Facebook} alt="" />
          </div>
        </div>
        {/* background circles */}
        <div className="w-backcircle blueCircle"></div>
        <div className="w-backcircle yellowCircle"></div>
      </div>
    </div>
  );
};

export default Works;
