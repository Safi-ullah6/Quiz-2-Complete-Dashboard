import React from "react";
import "./TopText.css";

const TopText = () => {
  return (
    <section className="top-txt">
      <div className="head container">
        <div className="head-txt">
          <p>Free shipping, 30-day return or refund guarantee.</p>
        </div>
        <div className="sign_in_up">
          <a href="#">SIGN IN</a>
          <a href="#">SIGN UP</a>
        </div>
      </div>
    </section>
  );
};

export default TopText;
