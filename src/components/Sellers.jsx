import React from "react";
import "./Sellers.css";

const sections = [
  {
    title: "Top Sales",
    products: [
      {
        name: "PS England Shoes",
        price: "$37.24",
        image: "https://i.postimg.cc/8CmBZH5N/shoes.webp",
        rating: 3,
        colors: ["red", "blue", "white"],
      },
      {
        name: "PS England Jacket",
        price: "$17.24",
        image: "https://i.postimg.cc/76X9ZV8m/Screenshot_from_2022-06-03_18-45-12.png",
        rating: 2,
        colors: ["green", "grey", "brown"],
      },
      {
        name: "PS England Shirt",
        price: "$27.24",
        image: "https://i.postimg.cc/j2FhzSjf/bs2.png",
        rating: 4,
        colors: ["brown", "green", "blue"],
      },
      {
        name: "PS England Shoes",
        price: "$43.67",
        image: "https://i.postimg.cc/QtjSDzPF/bs3.png",
        rating: 5,
        colors: ["red", "grey", "blue"],
      },
    ],
  },
  {
    title: "New Arrivals",
    products: [
      {
        name: "PS England T-Shirt",
        price: "$10.23",
        image: "https://i.postimg.cc/fbnB2yfj/na1.png",
        rating: 5,
        colors: ["blank", "blue", "brown"],
      },
      {
        name: "PS England Bag",
        price: "$09.28",
        image: "https://i.postimg.cc/zD02zJq8/na2.png",
        rating: 1,
        colors: ["brown", "red", "green"],
      },
      {
        name: "PS England Sunglass",
        price: "$06.24",
        image: "https://i.postimg.cc/Dfj5VBcz/sunglasses1.jpg",
        rating: 5,
        colors: ["grey", "blank", "blank"],
      },
      {
        name: "PS England Shoes",
        price: "$43.67",
        image: "https://i.postimg.cc/FszW12Kc/na4.png",
        rating: 5,
        colors: ["grey", "red", "blue"],
      },
    ],
  },
  {
    title: "Hot Sales",
    products: [
      {
        name: "PS England Shoes",
        price: "$37.24",
        image: "https://i.postimg.cc/jS7pSQLf/na4.png",
        rating: 5,
        colors: ["grey", "black", "blue"],
      },
      {
        name: "PS England T-Shirt",
        price: "$10.23",
        image: "https://i.postimg.cc/fbnB2yfj/na1.png",
        rating: 5,
        colors: ["blank", "blue", "brown"],
      },
      {
        name: "PS England Shirt",
        price: "$15.24",
        image: "https://i.postimg.cc/RhVP7YQk/hs1.png",
        rating: 5,
        colors: ["blank", "red", "blue"],
      },
      {
        name: "PS England Bag",
        price: "$09.28",
        image: "https://i.postimg.cc/zD02zJq8/na2.png",
        rating: 1,
        colors: ["blank", "grey", "brown"],
      },
    ],
  },
];

function Sellers() {
  return (
    <section id="sellers">
      {sections.map((section, i) => (
        <div className="seller container" key={i}>
          <h2>{section.title}</h2>
          <div className="best-seller">
            {section.products.map((item, index) => (
              <div className="best-card" key={index}>
                <img src={item.image} alt={item.name} />
                <div className="product-info">
                  <p className="name">{item.name}</p>

                  <div className="rating">
                    {[...Array(5)].map((_, starIndex) => (
                      <i
                        key={starIndex}
                        className={
                          starIndex < item.rating
                            ? "bx bxs-star"
                            : "bx bx-star"
                        }
                      ></i>
                    ))}
                  </div>

                  <div className="price">{item.price}</div>

                  <div className="colors">
                    {item.colors.map((c, ci) => (
                      <i
                        key={ci}
                        className={`bx bxs-circle ${c}`}
                        title={c}
                      ></i>
                    ))}
                  </div>

                  <div className="buy-now">
                    <button>
                      <a href="https://codepen.io/sanketbodke/full/mdprZOq">
                        Buy Now
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Sellers;
