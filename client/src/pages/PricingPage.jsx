import { CheckIcon } from "@phosphor-icons/react";
import Faq from "../components/Faq";
import Cta from "../components/Cta";
import "./PricingPage.css";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    text: "Everything you need to record your home and check your coverage.",
    features: [
      "Unlimited rooms and items",
      "Photos and receipts for every item",
      "Coverage gap check",
      "One-click claim report",
    ],
    button: "Get started free",
    featured: true,
    comingSoon: false,
  },
  {
    name: "Premium",
    price: "$8",
    period: "per month",
    text: "For bigger homes and families who want more help.",
    features: [
      "Everything in Free",
      "Share your home with family",
      "Automatic price updates",
      "Priority support",
    ],
    button: "Notify me",
    featured: false,
    comingSoon: true,
  },
];

const pricingFaqs = [
  {
    question: "Is the Free plan really free?",
    answer: "Yes. No card needed, and there is no time limit.",
  },
  {
    question: "What will Premium cost?",
    answer:
      "We plan to launch it at $8 a month. Free users will get an early offer.",
  },
  {
    question: "Will I lose my data if I change plans?",
    answer: "No. Your items, photos and receipts stay the same on every plan.",
  },
  {
    question: "Can I cancel Premium anytime?",
    answer: "Yes. Cancel in one click and you go back to Free.",
  },
];

function PricingPage() {
  return (
    <>
      <section className="pricing">
        <div className="pricing-header">
          <p className="section-label">PRICING</p>
          <h1 className="section-heading">Simple pricing. Start free.</h1>
          <p className="section-text">
            Track your whole home for free. Premium tools for bigger collections
            are on the way.
          </p>
        </div>

        <div className="pricing-plans">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`card plan ${plan.featured ? "plan-featured" : ""}`}
            >
              <div className="plan-top">
                <h2 className="plan-name">{plan.name}</h2>
                {plan.comingSoon && (
                  <span className="chip chip-orange">Coming soon</span>
                )}
              </div>
              <p className="plan-price">
                {plan.price} <span>{plan.period}</span>
              </p>
              <p className="plan-text">{plan.text}</p>
              <a
                href="#"
                className={`btn ${plan.featured ? "btn-primary" : "btn-secondary"}`}
              >
                {plan.button}
              </a>
              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon size={20} weight="bold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Faq items={pricingFaqs} />
      <Cta />
    </>
  );
}

export default PricingPage;
