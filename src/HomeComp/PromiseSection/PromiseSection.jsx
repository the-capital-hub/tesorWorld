
import React from "react";
import {
  FiAward,
  FiHome,
  FiFeather,
} from "react-icons/fi";

import "./PromiseSection.css";

const promises = [
  {
    id: 1,
    icon: <FiAward />,
    title: "Assured",
    subtitle: "Quality",
  },
  {
    id: 2,
    icon: <FiFeather />,
    title: "Timeless",
    subtitle: "Design",
  },
  {
    id: 3,
    icon: <FiHome />,
    title: "Enriching",
    subtitle: "Spaces",
  },
];

const PromiseSection = () => {
  return (
    <section className="tw-promise">

      {/* Background image */}
      <div className="tw-promise-background">
        <img
          src="/images/home/our-promise-interior.png"
          alt="Elegant Tesor World luxury living room"
          loading="lazy"
        />
      </div>

      {/* Soft background overlay */}
      <div className="tw-promise-overlay" />

      {/* Main content */}
      <div className="tw-promise-container">

        {/* Brand identity */}
        <div className="tw-promise-brand">
          <span className="tw-promise-brand-icon">✧</span>
          <div className="tw-promise-brand-name">
            TESOR WORLD
          </div>
          <div className="tw-promise-brand-lines">
            <span />
            <span />
          </div>
        </div>

        {/* Promise label */}
        <div className="tw-promise-label">
          OUR PROMISE
        </div>

        {/* Main heading */}
        <div className="tw-promise-heading">
          <h2>
            Beautiful Products.
            <span>Better Living.</span>
          </h2>
        </div>

        {/* Decorative ornament */}
        <div className="tw-promise-ornament">
          <span />
          <i>◇</i>
          <span />
        </div>

        {/* Description */}
        <p className="tw-promise-description">
          Quality, design and functionality come together
          <br className="tw-promise-desktop-break" />
          to create welcoming and inspiring spaces.
        </p>

        {/* Three brand pillars */}
        <div className="tw-promise-pillars">

          {promises.map((promise, index) => (
            <React.Fragment key={promise.id}>

              <div className="tw-promise-pillar">

                <div className="tw-promise-pillar-icon">
                  {promise.icon}
                </div>

                <h3>
                  {promise.title}
                  <span>{promise.subtitle}</span>
                </h3>

              </div>

              {index !== promises.length - 1 && (
                <div className="tw-promise-divider" />
              )}

            </React.Fragment>
          ))}

        </div>

      </div>
    </section>
  );
};

export default PromiseSection;
