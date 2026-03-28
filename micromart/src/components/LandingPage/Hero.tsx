import { ArrowRight, Clock, Truck, Shield } from "lucide-react";
import heroImage from "../../assets/jj.jpeg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-background opacity-60"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-8">

            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/20 text-primary text-sm font-medium">
                <Clock className="w-4 h-4 mr-2" />
                Order in minutes, delivered fast
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Get Your Orders in
                <span className="text-primary"> Minutes</span>
              </h1>

              <p className="text-xl text-text-soft leading-relaxed max-w-lg">
                Experience lightning-fast ecommerce with our professional platform.
                Order what you need and get it delivered in record time.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center px-4 py-2 rounded-full bg-card border border-border shadow-sm">
                <Truck className="w-4 h-4 mr-2 text-primary" />
                <span className="text-sm font-medium text-foreground">Fast Delivery</span>
              </div>

              <div className="flex items-center px-4 py-2 rounded-full bg-card border border-border shadow-sm">
                <Shield className="w-4 h-4 mr-2 text-primary" />
                <span className="text-sm font-medium text-foreground">Secure Orders</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                className="group inline-flex items-center justify-center
                           px-6 py-3 bg-primary text-inverse font-medium rounded-lg
                           hover:bg-secondary transition-colors"
                onClick={() => navigate("/search")}
              >
                Start Exploring Now
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10min</div>
                <div className="text-sm text-text-soft">Avg Order Time</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-text-soft">Fast Support</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99%</div>
                <div className="text-sm text-text-soft">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-sm">
              <img
                src={heroImage}
                alt="Fast ecommerce delivery"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-background/10"></div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Express Delivery</div>
                  <div className="text-sm text-text-soft">Ready in minutes</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
