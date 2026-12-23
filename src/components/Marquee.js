import React from "react";
import "../styles/Marquee.css";

/**
 * Technology logo marquee.
 * Accepts images as strings or { src, alt } objects.
 * The list is duplicated once for a seamless loop; the duplicate
 * is hidden from assistive technology.
 */
const Marquee = ({ images = [] }) => {
  const items = images.map((image, index) =>
    typeof image === "string"
      ? { src: image, alt: `Technology logo ${index + 1}` }
      : image
  );

  const renderItems = (ariaHidden) =>
    items.map((item, index) => (
      <div
        className="marquee-item"
        key={`${ariaHidden ? "dup" : "main"}-${item.src}-${index}`}
        aria-hidden={ariaHidden || undefined}
      >
        <img
          src={item.src}
          alt={ariaHidden ? "" : item.alt}
          className="marquee-image"
          loading="lazy"
          draggable="false"
        />
      </div>
    ));

  return (
    <div className="marquee-container" aria-label="Core technology stack">
      <div className="marquee-wrapper">
        <div className="marquee">
          {renderItems(false)}
          {renderItems(true)}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
