import { ArrowRight, Clock, CheckCircle } from "lucide-react";

const CTA = () => {
  const benefits = [
    "Complete orders in under two minutes",
    "Fast and reliable delivery options",
    "Secure and trusted payment processing",
    "Customer support available 24/7"
  ];

  return (
    <section className="relative py-20 bg-primary overflow-hidden">
      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-secondary/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-10">

          {/* Header */}
          <div className="space-y-5">
            <div className="inline-flex items-center px-6 py-2 rounded-full
                            bg-accent/30 text-foreground text-sm font-medium">
              <Clock className="w-4 h-4 mr-2 text-foreground" />
              Get started instantly
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-inverse leading-tight">
              A Faster Way to
              <br />
              <span className="text-accent">Shop Online</span>
            </h2>

            <p className="text-lg text-inverse/90 leading-relaxed max-w-2xl mx-auto">
              Discover a seamless shopping experience trusted by thousands.
              Browse, order, and checkout with confidence — all in just minutes.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 text-inverse/90"
              >
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            <button
              className="group min-w-[200px] px-6 py-3 rounded-lg
                         bg-accent text-foreground
                         font-medium flex items-center justify-center gap-2
                         hover:opacity-90 transition"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              className="min-w-[200px] px-6 py-3 rounded-lg
                         border border-inverse/30 bg-inverse/10
                         text-inverse font-medium
                         hover:bg-inverse/20 transition"
            >
              View Catalog
            </button>

          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-inverse/20">

            <div className="text-center">
              <div className="text-3xl font-bold text-inverse">
                50K+
              </div>
              <div className="text-sm text-inverse/80">
                Active Customers
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-inverse">
                ~2 min
              </div>
              <div className="text-sm text-inverse/80">
                Average Checkout
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-inverse">
                99.9%
              </div>
              <div className="text-sm text-inverse/80">
                Platform Uptime
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
