import { Link, useParams } from "react-router";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { guides } from "../data/guides";
import GuideCard from "../components/GuideCard";
import NotFoundPage from "./NotFoundPage";
import "./GuideArticlePage.css";

function GuideArticlePage() {
  const { slug } = useParams();
  const guide = guides.find((item) => item.slug === slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedGuides = guides.filter((item) => item.slug !== slug);

  return (
    <>
      <article className="article">
        <Link to="/guides" className="article-back">
          <ArrowLeftIcon size={20} weight="bold" />
          All guides
        </Link>
        <span className="chip chip-orange">{guide.readTime}</span>
        <h1 className="section-heading">{guide.title}</h1>
        <p className="section-text">{guide.summary}</p>
        <img className="article-photo" src={guide.image} alt={guide.imageAlt} />

        {guide.sections.map((section) => (
          <section key={section.heading} className="article-section">
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </article>

      <section className="related">
        <h2 className="section-heading">More guides</h2>
        <div className="guides-grid">
          {relatedGuides.map((item) => (
            <GuideCard key={item.slug} guide={item} />
          ))}
        </div>
      </section>
    </>
  );
}

export default GuideArticlePage;
