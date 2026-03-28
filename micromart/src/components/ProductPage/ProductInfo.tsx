const ProductInfo = () => {
  const renderStars = (count:any) => "★".repeat(count) + "☆".repeat(5 - count);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px" }}>
      {/* Product Title & Badge */}
      <div>
        <span
          style={{
            display: "inline-block",
            marginBottom: "8px",
            padding: "4px 8px",
            backgroundColor: "#f5b800",
            color: "#000",
            borderRadius: "4px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          Best Seller
        </span>
        <h1 style={{ fontSize: "32px", fontWeight: "bold", margin: "8px 0" }}>
          Premium Wireless Headphones
        </h1>
        <p style={{ fontSize: "16px", color: "#666" }}>
          Professional over-ear headphones with active noise cancellation
        </p>
      </div>

      {/* Rating & Reviews */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "12px" }}>
        <div>{renderStars(4)}</div>
        <span style={{ fontSize: "14px", color: "#666" }}>4.5 out of 5</span>
        <span
          style={{
            fontSize: "14px",
            color: "#0077cc",
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          (2,847 reviews)
        </span>
      </div>

      {/* Price */}
      <div style={{ marginTop: "16px", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
          <span style={{ fontSize: "24px", fontWeight: "bold" }}>$299.99</span>
          <span style={{ fontSize: "20px", color: "#666", textDecoration: "line-through" }}>
            $399.99
          </span>
          <span
            style={{
              padding: "2px 6px",
              backgroundColor: "#ff4d4f",
              color: "#fff",
              borderRadius: "4px",
              fontSize: "12px",
            }}
          >
            25% OFF
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "#666" }}>Free shipping on orders over $50</p>
      </div>

      {/* Key Features */}
      <div style={{ marginBottom: "16px" }}>
        <h3 style={{ fontWeight: "bold" }}>Key Features:</h3>
        <ul style={{ paddingLeft: "16px", color: "#666", marginTop: "8px" }}>
          <li style={{ marginBottom: "4px" }}>• Active Noise Cancellation Technology</li>
          <li style={{ marginBottom: "4px" }}>• 40+ Hours Battery Life</li>
          <li style={{ marginBottom: "4px" }}>• Premium Comfort Padding</li>
          <li>• Multi-Device Connectivity</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            style={{
              flex: 1,
              background: "linear-gradient(90deg, #ff7a00, #ffb300)",
              color: "#fff",
              padding: "12px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
            }}
          >
            🛒 Add to Cart
          </button>
          <button
            style={{
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            ❤️
          </button>
          <button
            style={{
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            🔗
          </button>
        </div>

        <button
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#f5b800",
            border: "none",
            borderRadius: "4px",
            color: "#000",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Buy Now - Fast Checkout
        </button>
      </div>

      {/* Shipping Info */}
      <div
        style={{
          padding: "12px",
          backgroundColor: "#fff5e6",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "bold" }}>
          🚚 Free 2-Day Shipping
        </div>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}>
          Order by 2 PM EST for same-day processing
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;
