import { Link } from "react-scroll";
import "./Navbar2.css";
import { themeContext } from "../../Context";
import { useContext } from "react";

const Navbar2 = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="n-list2" style={{ border: "2px solid var(--orange)" }}>
      <ul
        style={{
          color: darkMode ? "black" : "",
        }}
      >
        <Link spy={true} to="Navbar" smooth={true}>
          <li>Home</li>
        </Link>

        <Link spy={true} to="Services" smooth={true}>
          <li>Services</li>
        </Link>

        <Link spy={true} to="Experience" smooth={true}>
          <li>Experience</li>
        </Link>

        <Link spy={true} to="Portfolio" smooth={true}>
          <li>Portfolio</li>
        </Link>

        <Link spy={true} to="Testimonials" smooth={true}>
          <li>Testimonials</li>
        </Link>
      </ul>
    </div>
  );
};

export default Navbar2;
