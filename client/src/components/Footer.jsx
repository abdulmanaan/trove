import "./Footer.css";
import { Link } from "react-router";

const footerColumns = [
  {
    title: "PRODUCT",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Coverage check", href: "/#calculator" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Trove<span>.</span>
          </Link>

          <p>Your home, on record.</p>
        </div>

        <nav className="footer-links">
          {footerColumns.map((column) => (
            <div key={column.title} className="footer-column">
              <p className="footer-title">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {year} Trove. All rights reserved.</p>
        <div className="footer-legal">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
