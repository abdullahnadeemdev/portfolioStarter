import "./Cards.css";
import { useContext } from "react";
import { themeContext } from "../../Context";

const Cards = ({ emoji, head, detail }) => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="card">
      <img src={emoji} alt="" />
      <span>{head}</span>
      <span>{detail}</span>
      <button className="c-btn" style={{ width: "5rem" }}>
        Learn more
      </button>
    </div>
  );
};

export default Cards;
