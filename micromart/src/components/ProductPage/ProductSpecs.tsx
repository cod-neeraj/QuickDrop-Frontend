import React, { useState } from "react";

const ProductSpecs = () => {
  const specifications = [
    { label: "Driver Size", value: "50mm Dynamic" },
    { label: "Frequency Response", value: "20Hz - 40kHz" },
    { label: "Impedance", value: "32 Ohm" },
    { label: "Battery Life", value: "40+ Hours" },
    { label: "Charging Time", value: "3 Hours" },
    { label: "Weight", value: "290g" },
    { label: "Connectivity", value: "Bluetooth 5.0, USB-C, 3.5mm" },
    { label: "Microphone", value: "Built-in with CVC 8.0" },
  ];

  const features = [
    "Active Noise Cancellation with multiple modes",
    "Transparency mode for ambient awareness",
    "Multi-point Bluetooth connection",
    "App customization for EQ settings",
    "Touch controls for music and calls",
    "Foldable design for easy portability",
    "Premium materials with leather padding",
    "Voice assistant compatibility",
  ];

  const [activeTab, setActiveTab] = useState("specs");

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>
        Product Details
      </h2>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {["specs", "features", "compatibility"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              border: "1px solid #ccc",
              borderBottom: activeTab === tab ? "2px solid #000" : "1px solid #ccc",
              fontWeight: activeTab === tab ? "bold" : "normal",
              cursor: "pointer",
              borderRadius: "4px 4px 0 0",
              background: activeTab === tab ? "#f0f0f0" : "#fff",
            }}
          >
            {tab === "specs" && "Specifications"}
            {tab === "features" && "Features"}
            {tab === "compatibility" && "Compatibility"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "0 4px 4px 4px",
          padding: "16px",
          background: "#fff",
        }}
      >
        {activeTab === "specs" && (
          <div>
            <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Technical Specifications</h3>
            <div style={{ display: "grid", gap: "8px" }}>
              {specifications.map((spec, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: index !== specifications.length - 1 ? "1px solid #eee" : "none",
                  }}
                >
                  <span style={{ color: "#666" }}>{spec.label}</span>
                  <span style={{ fontWeight: "bold" }}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div>
            <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Key Features</h3>
            <ul style={{ paddingLeft: "16px", color: "#666" }}>
              {features.map((feature, index) => (
                <li key={index} style={{ marginBottom: "6px" }}>
                  • {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "compatibility" && (
          <div>
            <h3 style={{ fontWeight: "bold", marginBottom: "12px" }}>Device Compatibility</h3>

            <div style={{ marginBottom: "12px" }}>
              <h4 style={{ fontWeight: "bold", marginBottom: "4px" }}>Mobile Devices</h4>
              <p style={{ color: "#666" }}>
                Compatible with iPhone, Android smartphones, tablets, and all Bluetooth-enabled devices.
              </p>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <h4 style={{ fontWeight: "bold", marginBottom: "4px" }}>Computers</h4>
              <p style={{ color: "#666" }}>
                Works with Windows, macOS, and Linux systems via Bluetooth or wired connection.
              </p>
            </div>

            <div>
              <h4 style={{ fontWeight: "bold", marginBottom: "4px" }}>Gaming Consoles</h4>
              <p style={{ color: "#666" }}>
                PlayStation, Xbox, Nintendo Switch compatible with 3.5mm cable included.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSpecs;
