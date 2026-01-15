import React from "react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="section-card">
      <h2>Contact Us</h2>

      <div className="contact-box">
        <p><strong>Phone:</strong> +91 7972589051</p>
        <p><strong>Location:</strong> Badlapur, Mumbai, India</p>

        <div className="social-links">
          {/* WhatsApp */}
          <a
            href="https://wa.me/917972589051"
            target="_blank"
            rel="noopener noreferrer"
            className="icon"
          >
            <FaWhatsapp size={32} color="#25D366" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/shree_makeupartist_official"
            target="_blank"
            rel="noopener noreferrer"
            className="icon"
          >
            <FaInstagram size={32} color="#E1306C" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
