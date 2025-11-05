import React from "react";

const SERVICES = [
  {
    id: 1,
    title: "Custom Design",
    img: "https://i.postimg.cc/8zQkJ9nP/service1.jpg",
    desc: "Tailored design solutions for modern brands.",
  },
  {
    id: 2,
    title: "Quality Fabric",
    img: "https://i.postimg.cc/XY6zqk8b/service2.jpg",
    desc: "Premium materials selected for durability.",
  },
  {
    id: 3,
    title: "Fast Delivery",
    img: "https://i.postimg.cc/7h4V1Z0r/service3.jpg",
    desc: "Reliable shipping and delivery options.",
  },
  {
    id: 4,
    title: "Customer Support",
    img: "https://i.postimg.cc/T2y2Rr8Z/service4.jpg",
    desc: "24/7 support for our customers.",
  },
];

export default function Services() {
  return (
    <section className="container" style={{ padding: "60px 16px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h1
          style={{
            textAlign: "center",
            fontSize: "2.4rem",
            color: "#222",
            marginBottom: 40,
          }}
        >
          Our Services
        </h1>

        <p
          style={{
            textAlign: "center",
            maxWidth: 700,
            margin: "0 auto 50px",
            color: "#666",
            lineHeight: 1.6,
          }}
        >
          Experience premium fashion services tailored to your needs. From
          personal styling to custom alterations, we're committed to providing
          exceptional service at every step.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 30,
            margin: "0 auto",
          }}
        >
          {SERVICES.map((s) => (
            <article
              key={s.id}
              style={{
                borderRadius: 12,
                overflow: "hidden",
                backgroundColor: "#fff",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                transition: "transform 0.3s ease",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  position: "relative",
                  paddingTop: "66%", // 3:2 aspect ratio
                  overflow: "hidden",
                }}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <div
                style={{
                  padding: "24px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.4rem",
                    color: "#222",
                    marginBottom: "12px",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    color: "#666",
                    lineHeight: 1.6,
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {s.desc}
                </p>
                <a
                  href="#"
                  style={{
                    marginTop: "20px",
                    color: "#007bff",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  Learn more
                  <span style={{ marginLeft: "4px" }}>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
