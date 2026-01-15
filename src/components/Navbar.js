import React from "react";

const Navbar = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">Shree Beauty Parlour</div>
      <div className="nav-links">
        <a href="#services" onClick={(e) => scrollToSection(e, "services")}>
          Services
        </a>
        <a href="#gallery" onClick={(e) => scrollToSection(e, "gallery")}>
          Gallery
        </a>
        <a href="#contact" onClick={(e) => scrollToSection(e, "contact")}>
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
