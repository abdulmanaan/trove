import { CheckIcon } from "@phosphor-icons/react";
import "./FeatureSplit.css";

function FeatureSplit({
  label,
  title,
  text,
  points = [],
  reverse = false,
  children,
}) {
  return (
    <section className={`split ${reverse ? "split-reverse" : ""}`}>
      <div className="split-text">
        <p className="section-label">{label}</p>
        <h2 className="section-heading">{title}</h2>
        <p className="section-text">{text}</p>
        {points.length > 0 && (
          <ul className="split-points">
            {points.map((point) => (
              <li key={point}>
                <CheckIcon size={20} weight="bold" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="split-visual" aria-hidden="true">
        {children}
      </div>
    </section>
  );
}

export default FeatureSplit;
