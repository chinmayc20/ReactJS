// Hero.js
import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="about-section">

      {/* ABOUT HEADING */}
      <h2 className="about-heading">About Me</h2>

      <div className="about-container">

        {/* LEFT: IMAGE WITH PLACEHOLDER */}
        {/* <div className="about-image">
         <img
  src="https://i.ibb.co/1m2kL1g/female-silhouette.png"
  alt="Makeup Artist Placeholder"
  className="about-photo"
/>



        </div> */}

        {/* RIGHT: TEXT */}
        <div className="about-text">
          <h2 className="artist-name">Shraddha Kadam</h2>
          <h3 className="artist-title">Professional Makeup Artist</h3>

          <p>
            I am a certified bridal makeup artist specializing in creating
            flawless, long-lasting makeup looks for weddings and special
            occasions. From soft natural glam to bold bridal transformations,
            every look is crafted to match your unique style, personality,
            and features.
          </p>

          <p>
            My goal is to enhance your natural beauty while ensuring comfort
            and confidence — making you feel radiant, elegant, and
            camera-ready throughout your special day.
          </p>

          <a href="#contact" className="cta-button">Book Now</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
