import "./Cta.css";

function Cta() {
  return (
    <section className="cta">
      <div className="cta-panel">
        <h2 className="cta-heading">
          Start counting
          <br />
          what you own.
        </h2>
        <p className="cta-text">
          It takes ten minutes to log your first room. Your future self will
          thank you.
        </p>
        <a href="#" className="btn btn-dark">
          Get started free
        </a>
      </div>
    </section>
  );
}

export default Cta;
