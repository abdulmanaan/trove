import "./UseCases.css";
import moving from "../assets/use-cases/moving.png";
import policy from "../assets/use-cases/policy.png";
import loss from "../assets/use-cases/loss.png";

const useCases = [
  {
    number: "01",
    title: "Moving house",
    text: "Log every box as you pack, so nothing goes missing between homes.",
    photo: moving,
    alt: "Living room with stacked moving boxes",
  },
  {
    number: "02",
    title: "Renewing your policy",
    text: "See your real total before you sign, and raise your limit if you need to.",
    photo: policy,
    alt: "Desk with insurance papers and a cup of coffee",
  },
  {
    number: "03",
    title: "After a loss",
    text: "Send your insurer a full list with photos and receipts the same day.",
    photo: loss,
    alt: "Living room drying out after water damage",
  },
];

function UseCases() {
  return (
    <section className="use-cases">
      <div className="use-cases-header">
        <p className="section-label">USE CASES</p>
        <h2 className="section-heading">Built for the moments that matter.</h2>
      </div>

      <div className="use-cases-list">
        {useCases.map((useCase) => (
          <article key={useCase.number} className="use-case">
            <img
              className="use-case-photo"
              src={useCase.photo}
              alt={useCase.alt}
            />
            <div className="use-case-content">
              <span className="use-case-number">{useCase.number}</span>
              <h3>{useCase.title}</h3>
              <p>{useCase.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UseCases;
