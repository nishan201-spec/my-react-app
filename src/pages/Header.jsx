import { useState } from "react";
// import "../Header.css"; // নিচে CSS দেয়া আছে
import "../styles/Header.css"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="site-header">
      <div className="container">
        {/* Logo */}
        <div className="logo">
          <a href="#home">
            <img src="../../public/1000005260.jpg" className="rounded-circle img-fluid" alt="Md Nishan Ali Logo" />
          </a>
        </div>

        {/* Navigation */}
        <nav className={`main-nav ${isOpen ? "active" : ""}`}>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Hamburger */}
        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
};

export default Header;
