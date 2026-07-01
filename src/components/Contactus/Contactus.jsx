import React from "react";
import "./Contactus.css";
import { assets } from "../../assets/assets";

const Contactus = () => {
  return (
    <div className="contact-page" id="contact-page">

      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Get in touch with our team anytime.
        </p>
      </div>

      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <div className="contact-card">
            <h3>📍 Address</h3>
            <p>Lucknow, Uttar Pradesh, India</p>
          </div>

          <div className="contact-card">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-card">
            <h3>📧 Email</h3>
            <p>support@tomato.com</p>
          </div>

          <div className="contact-card">
            <h3>🕒 Working Hours</h3>
            <p>Mon - Sun : 9:00 AM - 11:00 PM</p>
          </div>
        </div>

        {/* Right Side */}
        <form className="contact-form">
          <h2>Send Message</h2>

          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contactus;