import { useState } from "react";
import Toggle from "../Toggle/Toggle";
import "./Navbar.css";
import Navbar2 from "./Navbar2";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menuClick, setMenuClick] = useState(false);

  const handleClick = () => {
    setMenuClick(!menuClick);
  };

  return (
    <div className="n-wrapper">
      <div className="n-left">
        <div className="n-name">Abdullah</div>
        <Toggle />
      </div>
      {/* 
      
      right section
        
        */}
      <div className="n-right">
        <button className="btn menu-btn" onClick={handleClick}>
          Menu
        </button>
        <div className="n-list">
          <ul>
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

        {/*
        
        btn for  list 2 
        
        */}

        {menuClick ? <Navbar2 /> : ""}

        {/*
        
        
        
        n-list2
        
        
        
        
        */}

        <div className="btn n-btn">
          <p>Contact</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
