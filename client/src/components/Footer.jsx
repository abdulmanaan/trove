import "./Footer.css";

const footerColumns = [
  {
    title: "PRODUCT",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#" },
      { label: "Coverage check", href: "#calculator" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Guides", href: "#" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            Trove<span>.</span>
          </a>
          <p>Your home, on record.</p>
        </div>

        <nav className="footer-links">
          {footerColumns.map((column) => (
            <div key={column.title} className="footer-column">
              <p className="footer-title">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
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
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
