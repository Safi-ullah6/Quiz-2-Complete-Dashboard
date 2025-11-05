import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer>
      <div className="footer-container container">
        <div className="content_1">
          <img
            src="https://i.postimg.cc/htGyQ4JB/footer-logo.png"
            alt="logo"
            className="footer-logo"
          />
          <p>
            The customer is at the heart of our
            <br />
            unique business model, which includes
            <br />
            design.
          </p>
          <img
            src="https://i.postimg.cc/Nj9dgJ98/cards.png"
            alt="cards"
            className="footer-cards"
          />
        </div>

        <div className="content_2">
          <h4>SHOPPING</h4>
          <a href="#sellers">Clothing Store</a>
          <a href="#sellers">Trending Shoes</a>
          <a href="#sellers">Accessories</a>
          <a href="#sellers">Sale</a>
        </div>

        <div className="content_3">
          <h4>CONTACT</h4>
          <Link to="/contact">Contact Us</Link>
          <a
            href="https://payment-method-sb.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Payment Method
          </a>
          <a
            href="https://delivery-status-sb.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Delivery
          </a>
          <a
            href="https://codepen.io/sandeshbodake/full/Jexxrv"
            target="_blank"
            rel="noreferrer"
          >
            Return and Exchange
          </a>
        </div>

        <div className="content_5">
          <h4>QUICK LINKS</h4>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="content_4">
          <h4>NEWSLETTER</h4>
          <p>
            Be the first to know about new
            <br />
            arrivals, look books, sales & promos!
          </p>
          <hr />
        </div>
      </div>

      <div className="f-design">
        <div className="f-design-txt container">
          <p>Design and Code by Safi Ullah & Atiq ur Rehman</p>
        </div>
      </div>
      <div
        className="f-social container"
        style={{ textAlign: "center", padding: "12px 0" }}
      >
        <a href="#" style={{ margin: 8 }}>
          <i className="bx bxl-facebook"></i>
        </a>
        <a href="#" style={{ margin: 8 }}>
          <i className="bx bxl-twitter"></i>
        </a>
        <a href="#" style={{ margin: 8 }}>
          <i className="bx bxl-instagram"></i>
        </a>
      </div>
    </footer>
  );
}
export default Footer;
