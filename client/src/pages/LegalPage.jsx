function LegalPage({ doc }) {
  return (
    <article className="article">
      <span className="chip chip-orange">Last updated {doc.updated}</span>
      <h1 className="section-heading">{doc.title}</h1>
      <p className="section-text">
        This is a sample policy for a portfolio project, not a real legal
        document.
      </p>

      {doc.sections.map((section) => (
        <section key={section.heading} className="article-section">
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  );
}

export default LegalPage;
