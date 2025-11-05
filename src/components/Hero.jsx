import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="home">
      <div className="home_page">
        <div className="home_img">
          <img
            src="https://i.postimg.cc/t403yfn9/home2.jpg"
            alt="Summer Collection"
          />
        </div>

        <div className="home_txt">
          <p className="collections">SUMMER COLLECTION</p>
          <h2>
            FALL - WINTER <br /> Collection 2025
          </h2>

          <div className="home_label">
            <p>
              A specialist label creating luxury essentials. Ethically crafted
              with an unwavering commitment to exceptional quality.
            </p>
          </div>

          <button className="shop-btn">
            <a href="#sellers">SHOP NOW</a>
            <i className="bx bx-right-arrow-alt"></i>
          </button>

          <div className="home_social_icons">
            <a href="#"><i className="bx bxl-facebook"></i></a>
            <a href="#"><i className="bx bxl-twitter"></i></a>
            <a href="#"><i className="bx bxl-pinterest"></i></a>
            <a href="#"><i className="bx bxl-instagram"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
