import { useState } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react";
import "./ContactPage.css";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="contact">
      <div className="contact-text">
        <p className="section-label">CONTACT</p>
        <h1 className="section-heading">Talk to a real person.</h1>
        <p className="section-text">
          Questions about Trove, your account or a claim? Send us a message and
          we will get back to you within one working day.
        </p>
      </div>

      <div className="card contact-card">
        {sent ? (
          <div className="contact-success">
            <CheckCircleIcon size={48} weight="bold" />
            <h2>Thanks, {name}.</h2>
            <p>Your message is in. We will reply to {email} soon.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field-label">Your name</span>
              <input
                className="field-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="field">
              <span className="field-label">Email</span>
              <input
                className="field-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="field">
              <span className="field-label">Message</span>
              <textarea
                className="field-input field-textarea"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default ContactPage;
