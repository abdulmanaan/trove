import { CaretDownIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        Trove<span>.</span>
      </Link>

      <nav className="navbar-links">
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <a href="#" className="navbar-dropdown">
          Resources
          <CaretDownIcon weight="bold" size={16} />
        </a>
        <a href="/about">About</a>
      </nav>

      <div className="navbar-actions">
        <a href="#">Log in</a>
        <button className="btn btn-primary">Get started</button>
      </div>

      <button
        className="navbar-menu"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? (
          <XIcon weight="bold" size={24} />
        ) : (
          <ListIcon weight="bold" size={24} />
        )}
      </button>

      {isOpen && (
        <div className="mobile-menu">
          <Link to="/features" onClick={closeMenu}>
            Features
          </Link>
          <Link to="/pricing" onClick={closeMenu}>
            Pricing
          </Link>
          <a href="#" onClick={closeMenu}>
            Resources
          </a>
          <a href="/about" onClick={closeMenu}>
            About
          </a>
          <a href="#" onClick={closeMenu}>
            Log in
          </a>
          <button className="btn btn-primary" onClick={closeMenu}>
            Get started
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
