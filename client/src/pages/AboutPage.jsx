import FeatureSplit from "../components/FeatureSplit";
import Cta from "../components/Cta";
import loss from "../assets/use-cases/loss.png";
import policy from "../assets/use-cases/policy.png";
import "./AboutPage.css";

function AboutPage() {
  return (
    <>
      <section className="page-header">
        <p className="section-label">ABOUT</p>
        <h1 className="section-heading">Proof for everything you own.</h1>
        <p className="section-text">
          Trove helps people keep a clear record of their home, so a bad day
          never turns into a lost claim.
        </p>
      </section>

      <FeatureSplit
        label="OUR STORY"
        title="Why we built Trove."
        text="Most people only think about what they own after something goes wrong. By then the receipts are gone and the photos were never taken. Trove makes the list before you need it."
      >
        <img
          className="about-photo"
          src={loss}
          alt="Living room drying out after water damage"
        />
      </FeatureSplit>

      <FeatureSplit
        reverse
        label="OUR MISSION"
        title="No more claims lost to missing proof."
        text="We want every household to know what it owns, what it is worth and whether its insurance really covers it. Simple tools, no jargon, free to start."
      >
        <img
          className="about-photo"
          src={policy}
          alt="Desk with insurance papers and a cup of coffee"
        />
      </FeatureSplit>

      <Cta />
    </>
  );
}

export default AboutPage;
