import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact container">
        {/* Header Section */}
        <header className="contact-header">
          <h1>Contact Us</h1>
          <p>
            Our team is ready to assist you — fill out the form below or reach
            out via email. We typically respond within 24 hours.
          </p>
        </header>

        {/* Main Contact Section */}
        <div className="contact-main">
          {/* Left Column - Contact Form */}
          <form
            action="https://formspree.io/f/xzbowpjq"
            method="POST"
            className="contact-form"
          >
            <h3>Send us a Message</h3>

            <div className="form-details">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" name="name" id="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" id="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" name="subject" id="subject" required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="shop-btn">
                Send Message
              </button>
            </div>
          </form>

          {/* Right Column - Info & Map */}
          <div className="contact-info-column">
            {/* Map */}
            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531590467!3d-37.816279742021294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5777f8f22d93a2a!2sMelbourne%20City!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau"
                width="100%"
                height="250"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location"
              ></iframe>
            </div>

            {/* Contact Info Card */}
            <div className="contact-info-card">
              <h3>Contact Information</h3>

              <div className="contact-info-sections">
                <div>
                  <h4>Store Address</h4>
                  <p>
                    123 Fashion Street
                    <br />
                    Melbourne VIC 3000
                    <br />
                    Australia
                  </p>
                </div>

                <div>
                  <h4>Contact Details</h4>
                  <p>
                    Email:{" "}
                    <a href="mailto:info@malefashion.com">
                      info@malefashion.com
                    </a>
                    <br />
                    Tel: <a href="tel:+61398765432">(03) 9876 5432</a>
                  </p>
                </div>

                <div>
                  <h4>Business Hours</h4>
                  <p>
                    Monday - Friday: 10am - 7pm
                    <br />
                    Saturday: 10am - 6pm
                    <br />
                    Sunday: 11am - 5pm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="contact-quick-links">
          <div className="quick-link-card">
            <h4>About Us</h4>
            <p>
              Learn more about our brand story, mission, and commitment to
              quality fashion.
            </p>
            <a href="/about">
              Learn more <span>→</span>
            </a>
          </div>

          <div className="quick-link-card">
            <h4>Our Services</h4>
            <p>
              Explore our range of services including personal styling,
              alterations, and more.
            </p>
            <a href="/services">
              View services <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
