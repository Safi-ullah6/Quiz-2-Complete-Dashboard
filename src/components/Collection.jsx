import React from "react";
import "./Collection.css";

function Collection() {
  return (
    <section id="collection">
      <div className="collections container">
        {/* Clothing */}
        <div className="collection-card">
          <img
            src="https://i.postimg.cc/Xqmwr12c/clothing.webp"
            alt="Clothing Collection"
          />
          <div className="collection-info">
            <p>Clothing Collections</p>
            <button>
              <a href="#sellers">SHOP NOW</a>
            </button>
          </div>
        </div>

        {/* Shoes */}
        <div className="collection-card">
          <img
            src="https://i.postimg.cc/8CmBZH5N/shoes.webp"
            alt="Shoes Spring"
          />
          <div className="collection-info">
            <p>Shoes Spring</p>
            <button>
              <a href="#sellers">SHOP NOW</a>
            </button>
          </div>
        </div>

        {/* Accessories */}
        <div className="collection-card">
          <img
            src="https://i.postimg.cc/MHv7KJYp/access.webp"
            alt="Accessories"
          />
          <div className="collection-info">
            <p>Accessories</p>
            <button>
              <a href="#sellers">SHOP NOW</a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Collection;
