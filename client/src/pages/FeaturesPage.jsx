import { BellIcon, WarningCircleIcon } from "@phosphor-icons/react";
import FeatureSplit from "../components/FeatureSplit";
import CoverageCard from "../components/CoverageCard";
import Cta from "../components/Cta";
import bag from "../assets/hero/bag.png";
import armchair from "../assets/hero/armchair.png";
import painting from "../assets/hero/painting.png";
import ring from "../assets/hero/ring.png";

const inventoryItems = [
  { name: "Painting", price: "$18,500", image: painting },
  { name: "Armchair", price: "$3,200", image: armchair },
  { name: "Bag", price: "$3,900", image: bag },
  { name: "Ring", price: "$5,600", image: ring },
];

function FeaturesPage() {
  return (
    <>
      <section className="page-header">
        <p className="section-label">FEATURES</p>
        <h1 className="section-heading">Built to get you paid.</h1>
        <p className="section-text">
          Everything Trove does, from the first photo you take to the day you
          file a claim.
        </p>
      </section>

      <FeatureSplit
        label="INVENTORY"
        title="Every item, room by room."
        text="Add a photo, the price, when you bought it and the receipt. Trove keeps it all in one safe place."
        points={[
          "Organize by home and room",
          "Photos and receipts in one place",
          "Total value updates as you add",
        ]}
      >
        <div className="inventory-grid">
          {inventoryItems.map((item) => (
            <div key={item.name} className="inventory-item">
              <img src={item.image} alt="" />
              <span className="inventory-tag">{item.price}</span>
            </div>
          ))}
        </div>
      </FeatureSplit>

      <FeatureSplit
        reverse
        label="COVERAGE"
        title="Know your gap before it costs you."
        text="Enter your policy limit and Trove compares it to what you own, so you see the gap right away."
        points={[
          "Coverage bar for every home",
          "Shows exactly how much you are short",
          "Updates every time you add an item",
        ]}
      >
        <CoverageCard percent={82} />
        <span className="chip chip-red">Underinsured by $28,600</span>
      </FeatureSplit>

      <FeatureSplit
        label="ALERTS"
        title="A heads-up before it's too late."
        text="Trove warns you when a new item pushes you over your limit, and reminds you to review it every year."
        points={[
          "Alert when you go over your limit",
          "Yearly reminder to check your policy",
          "No spam, only what matters",
        ]}
      >
        <div className="alert alert-red">
          <WarningCircleIcon size={24} weight="bold" />
          <div>
            <p className="alert-title">Over your limit</p>
            <p className="alert-text">
              Your new TV puts you $2,400 over your coverage.
            </p>
          </div>
        </div>
        <div className="alert alert-orange">
          <BellIcon size={24} weight="bold" />
          <div>
            <p className="alert-title">Yearly check-in</p>
            <p className="alert-text">
              It has been 12 months. Time to review your limit.
            </p>
          </div>
        </div>
      </FeatureSplit>

      <FeatureSplit
        reverse
        label="CLAIM REPORT"
        title="Your claim, ready in one click."
        text="Turn your whole inventory into a clean report with every item, photo, price and receipt."
        points={[
          "Download as PDF",
          "Every detail insurers ask for",
          "Ready the same day you need it",
        ]}
      >
        <div className="split-visual-row-inner">
          <div className="paper">
            <span className="paper-title"></span>
            <span className="paper-line"></span>
            <span className="paper-line"></span>
            <span className="paper-line"></span>
            <span className="paper-line"></span>
          </div>
          <span className="btn btn-primary">Download PDF</span>
        </div>
      </FeatureSplit>

      <Cta />
    </>
  );
}

export default FeaturesPage;
