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

  const [activeTab, setActiveTab] = useState<"specs" | "features" | "compatibility">("specs");

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Product Details</h2>

      {/* Tabs */}
      <div className="w-full">
        <div className="grid w-full grid-cols-3 bg-muted rounded-lg overflow-hidden">
          {["specs", "features", "compatibility"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-2 text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-background text-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "specs" && "Specifications"}
              {tab === "features" && "Features"}
              {tab === "compatibility" && "Compatibility"}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {/* Specifications */}
          {activeTab === "specs" && (
            <div className="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
              <h3 className="text-lg font-semibold leading-none tracking-tight mb-4">
                Technical Specifications
              </h3>
              <div className="grid gap-4">
                {specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-border/30 last:border-b-0"
                  >
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-medium text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          {activeTab === "features" && (
            <div className="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
              <h3 className="text-lg font-semibold leading-none tracking-tight mb-4">
                Key Features
              </h3>
              <div className="grid gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compatibility */}
          {activeTab === "compatibility" && (
            <div className="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 space-y-6">
              <h3 className="text-lg font-semibold leading-none tracking-tight mb-4">
                Device Compatibility
              </h3>

              <div>
                <h4 className="font-medium text-foreground mb-2">Mobile Devices</h4>
                <p className="text-muted-foreground">
                  Compatible with iPhone, Android smartphones, tablets, and all Bluetooth-enabled devices.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-2">Computers</h4>
                <p className="text-muted-foreground">
                  Works with Windows, macOS, and Linux systems via Bluetooth or wired connection.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-2">Gaming Consoles</h4>
                <p className="text-muted-foreground">
                  PlayStation, Xbox, Nintendo Switch compatible with 3.5mm cable included.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSpecs;
