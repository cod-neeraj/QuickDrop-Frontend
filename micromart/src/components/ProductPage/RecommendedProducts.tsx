import React from "react";
import product1Image from "../../assets/download.jpg";
import product2Image from "../../assets/download.jpg";
import product3Image from "../../assets/download.jpg";

const RecommendedProducts = () => {
  const recommendedProducts = [
    {
      id: 1,
      name: "Gaming Mouse Pro",
      image: product1Image,
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.3,
      reviews: 1247,
    },
    {
      id: 2,
      name: "Smart Fitness Tracker",
      image: product2Image,
      price: 149.99,
      originalPrice: 199.99,
      rating: 4.6,
      reviews: 2103,
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      image: product3Image,
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.4,
      reviews: 856,
    },
    {
      id: 4,
      name: "Wireless Earbuds",
      image: product1Image,
      price: 199.99,
      originalPrice: 249.99,
      rating: 4.7,
      reviews: 3421,
    },
  ];

  const renderStars = (rating:number) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return "★".repeat(fullStars) + "☆".repeat(emptyStars);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>
        You Might Also Like
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        {recommendedProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "12px",
              transition: "box-shadow 0.3s",
            }}
          >
            {/* Product Image */}
            <div
              style={{
                width: "100%",
                paddingBottom: "100%",
                position: "relative",
                overflow: "hidden",
                borderRadius: "8px",
                marginBottom: "12px",
                backgroundColor: "#f7f0e6",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.3s",
                }}
              />
            </div>

            {/* Product Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3
                style={{
                  fontWeight: "bold",
                  lineHeight: "1.2",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {product.name}
              </h3>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <span>{renderStars(product.rating)}</span>
                <span style={{ fontSize: "12px", color: "#666" }}>
                  {product.rating.toFixed(1)} ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontWeight: "bold" }}>${product.price}</span>
                <span style={{ fontSize: "12px", color: "#666", textDecoration: "line-through" }}>
                  ${product.originalPrice}
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                style={{
                  padding: "8px",
                  border: "none",
                  borderRadius: "4px",
                  background: "linear-gradient(90deg, #ff7a00, #ffb300)",
                  color: "#fff",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "16px" }}>
        <button
          style={{
            padding: "12px 24px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          View All Products
        </button>
      </div>
    </div>
  );
};

export default RecommendedProducts;
