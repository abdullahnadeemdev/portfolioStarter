import "./Experience.css";
import { useContext } from "react";
import { themeContext } from "../../Context";

const Experience = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="experience" id="Experience">
      <div className="achieve">
        <div className="circle" style={{ color: darkMode ? "black" : "" }}>
          8+
        </div>
        <span>years</span>
        <span>Experience</span>
      </div>

      <div className="achieve">
        <div className="circle" style={{ color: darkMode ? "black" : "" }}>
          20+
        </div>
        <span>completed</span>
        <span>projects</span>
      </div>

      <div className="achieve">
        <div className="circle" style={{ color: darkMode ? "black" : "" }}>
          5+
        </div>
        <span>companies</span>
        <span>work</span>
      </div>
    </div>
  );
};

export default Experience;
