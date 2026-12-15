import { CaretDownIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
        <div
          className="navbar-dropdown-wrap"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
          onFocus={() => setIsDropdownOpen(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsDropdownOpen(false);
            }
          }}
        >
          <Link to="/guides" className="navbar-dropdown">
            Resources
            <CaretDownIcon weight="bold" size={16} />
          </Link>
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-list">
                <Link to="/guides" onClick={() => setIsDropdownOpen(false)}>
                  Guides
                </Link>
                <Link to="/faq" onClick={() => setIsDropdownOpen(false)}>
                  FAQ
                </Link>
              </div>
            </div>
          )}
        </div>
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
          <Link to="/guides" onClick={closeMenu}>
            Guides
          </Link>
          <Link to="/faq" onClick={closeMenu}>
            FAQ
          </Link>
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
