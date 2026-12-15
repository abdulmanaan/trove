import Faq from "../components/Faq";
import Cta from "../components/Cta";

const basicsFaqs = [
  {
    question: "What is Trove?",
    answer:
      "Trove is a home inventory app. You record what you own room by room and see if your insurance really covers it.",
  },
  {
    question: "Who is Trove for?",
    answer:
      "Homeowners and renters who want proof of what they own, especially if they have valuable things.",
  },
  {
    question: "Do I need the exact price of everything?",
    answer:
      "No. Add your best guess now and update it when you find the receipt.",
  },
];

const coverageFaqs = [
  {
    question: "Where do I find my coverage limit?",
    answer:
      "Look for personal property or contents coverage on your policy's declarations page.",
  },
  {
    question: "How is the coverage gap worked out?",
    answer:
      "Trove adds up the value of your items and subtracts your limit. If the result is above zero, that is your gap.",
  },
  {
    question: "Will Trove remind me to check my policy?",
    answer: "Yes. Once a year Trove reminds you to review your limit.",
  },
];

const accountFaqs = [
  {
    question: "Can I sign in with Google?",
    answer: "Yes. You can sign up with email or with your Google account.",
  },
  {
    question: "Is my data private?",
    answer: "Yes. Your inventory is only visible to you.",
  },
  {
    question: "Can I delete my account?",
    answer: "Yes. Deleting your account removes your homes, items and photos.",
  },
];

function FaqPage() {
  return (
    <>
      <section className="page-header">
        <p className="section-label">FAQ</p>
        <h1 className="section-heading">Everything you wanted to ask.</h1>
        <p className="section-text">
          Answers about Trove, your coverage and your account. Still stuck? A
          real person is one message away.
        </p>
      </section>

      <Faq items={basicsFaqs} label="BASICS" title="Getting started" />
      <Faq
        items={coverageFaqs}
        label="COVERAGE"
        title="Your coverage"
        showContact={false}
      />
      <Faq
        items={accountFaqs}
        label="ACCOUNT"
        title="Your account"
        showContact={false}
      />
      <Cta />
    </>
  );
}

export default FaqPage;
