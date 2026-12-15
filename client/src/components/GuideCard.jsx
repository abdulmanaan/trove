import { Link } from "react-router";
import "./GuideCard.css";

function GuideCard({ guide }) {
  return (
    <Link to={`/guides/${guide.slug}`} className="card guide-card">
      <img
        className="guide-card-photo"
        src={guide.image}
        alt={guide.imageAlt}
      />
      <div className="guide-card-body">
        <span className="chip chip-orange">{guide.readTime}</span>
        <h3>{guide.title}</h3>
        <p>{guide.summary}</p>
      </div>
    </Link>
  );
}

export default GuideCard;
