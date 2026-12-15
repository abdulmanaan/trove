import { MinusCircleIcon, PlusCircleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router";
import "./Faq.css";

const homeFaqs = [
  {
    question: "Is Trove free?",
    answer:
      "Yes. You can track your items and check your coverage for free. Premium features are coming soon.",
  },
  {
    question: "Do I need the exact price of everything?",
    answer:
      "No. Add your best guess now and update it when you find the receipt.",
  },
  {
    question: "Will my insurer accept a Trove report?",
    answer:
      "It lists each item with its photo, price, date and receipt, the details insurers usually ask for. Final approval is always up to your insurer.",
  },
  {
    question: "Is my data private?",
    answer: "Yes. Your inventory is only visible to you.",
  },
  {
    question: "Can renters use Trove?",
    answer:
      "Yes. Renters insurance covers your belongings too, so the same steps apply.",
  },
];

function Faq({
  items = homeFaqs,
  label = "FAQ",
  title = "Questions, answered.",
  showContact = true,
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="faq-header">
        <p className="section-label">{label}</p>
        <h2 className="section-heading">{title}</h2>
        {showContact && (
          <>
            <p className="faq-intro">
              Still stuck? Write to us and a real person will reply.
            </p>
            <Link to="/contact" className="faq-contact">
              Contact us
            </Link>
          </>
        )}
      </div>
      <div className="faq-list">
        {items.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={faq.question} className="faq-item">
              <button
                className="faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? false : index)}
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <MinusCircleIcon size={24} />
                ) : (
                  <PlusCircleIcon size={24} />
                )}
              </button>
              {isOpen && <p className="faq-answer">{faq.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Faq;
