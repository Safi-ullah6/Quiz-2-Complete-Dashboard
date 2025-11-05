import React from "react";

export default function About() {
  return (
    <section className="container" style={{ padding: "60px 16px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h1 style={{ 
          textAlign: "center", 
          marginBottom: 40, 
          fontSize: "2.4rem",
          color: "#222" 
        }}>About Malefashion</h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 400px",
          gap: 40,
          alignItems: "start",
          marginBottom: 60
        }}>
          <div>
            <div style={{ marginBottom: 40 }}>
              <h3 style={{ 
                color: "#222",
                fontSize: "1.8rem",
                marginBottom: 16
              }}>Our Story</h3>
              <p style={{ 
                color: "#666", 
                lineHeight: 1.7,
                marginBottom: 16 
              }}>
                Since our founding in 2010, Malefashion has been at the forefront of contemporary men's fashion. What began as a small boutique in Melbourne has grown into a global brand, recognized for our commitment to quality, style, and sustainability.
              </p>
              <p style={{ color: "#666", lineHeight: 1.7 }}>
                Our collections blend timeless sophistication with modern trends, creating pieces that stand out while remaining versatile enough for everyday wear. Each item is carefully crafted using premium materials, ensuring both comfort and durability.
              </p>
            </div>

            <div style={{ marginBottom: 40 }}>
              <h3 style={{ 
                color: "#222",
                fontSize: "1.8rem",
                marginBottom: 16
              }}>Our Mission</h3>
              <p style={{ color: "#666", lineHeight: 1.7 }}>
                We believe that great style should be accessible to everyone. Our mission is to provide high-quality, contemporary menswear that empowers individuals to express their unique style with confidence. Through sustainable practices and ethical manufacturing, we're committed to making a positive impact on both fashion and the environment.
              </p>
            </div>

            <div>
              <h3 style={{ 
                color: "#222",
                fontSize: "1.8rem",
                marginBottom: 16
              }}>Our Products</h3>
              <p style={{ color: "#666", lineHeight: 1.7 }}>
                From premium casual wear to sophisticated formal attire, our collections feature carefully curated pieces that combine comfort with style. We source the finest materials and work with skilled artisans to create garments that not only look exceptional but are built to last.
              </p>
            </div>
          </div>

          <aside>
            <div style={{
              backgroundColor: "#f8f9fa",
              padding: 24,
              borderRadius: 12,
              marginBottom: 30,
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
            }}>
              <h4 style={{ 
                color: "#222",
                fontSize: "1.4rem",
                marginBottom: 16 
              }}>Visit Our Store</h4>
              
              <div style={{
                borderRadius: 8,
                overflow: "hidden",
                marginBottom: 16
              }}>
                <iframe
                  title="map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531590467!3d-37.816279742021294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5777f8f22d93a2a!2sMelbourne%20City!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div style={{ color: "#666", lineHeight: 1.6 }}>
                <p style={{ marginBottom: 8 }}>
                  <strong style={{ color: "#222" }}>Address:</strong><br />
                  123 Fashion Street<br />
                  Melbourne VIC 3000<br />
                  Australia
                </p>
                <p style={{ marginBottom: 8 }}>
                  <strong style={{ color: "#222" }}>Hours:</strong><br />
                  Mon-Fri: 10am - 7pm<br />
                  Sat-Sun: 11am - 5pm
                </p>
                <p>
                  <strong style={{ color: "#222" }}>Contact:</strong><br />
                  Tel: (03) 9876 5432<br />
                  Email: info@malefashion.com
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
