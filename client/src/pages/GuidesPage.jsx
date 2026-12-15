import { guides } from "../data/guides";
import GuideCard from "../components/GuideCard";
import Cta from "../components/Cta";

function GuidesPage() {
  return (
    <>
      <section className="page-header">
        <p className="section-label">GUIDES</p>
        <h1 className="section-heading">Guides for protecting what you own.</h1>
        <p className="section-text">
          Short, practical reads on home inventories, insurance and what to do
          when things go wrong.
        </p>
      </section>

      <section className="guides-list">
        <div className="guides-grid">
          {guides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}

export default GuidesPage;
