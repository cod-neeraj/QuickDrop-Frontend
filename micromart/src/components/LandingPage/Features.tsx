import {
  Clock,
  Truck,
  Shield,
  Headphones,
  Star,
  Zap
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Clock,
      title: "Fast Order Placement",
      description:
        "Complete your purchase in under two minutes with a simplified and efficient checkout experience."
    },
    {
      icon: Truck,
      title: "Reliable Express Delivery",
      description:
        "Orders are shipped through a well-optimized logistics network to ensure timely and dependable delivery."
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description:
        "All payments are protected using industry-standard encryption and secure payment gateways."
    },
    {
      icon: Headphones,
      title: "Dedicated Customer Support",
      description:
        "Our support team is available around the clock to assist with orders, returns, and inquiries."
    },
    {
      icon: Star,
      title: "Quality-Assured Products",
      description:
        "Each product undergoes verification and quality checks before being approved for dispatch."
    },
    {
      icon: Zap,
      title: "Rapid Order Processing",
      description:
        "Orders are confirmed and prepared for shipment immediately after successful payment."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Choose{" "}
            <span className="text-primary">
              QuickCart
            </span>
            ?
          </h2>
          <p className="text-lg text-text-soft max-w-2xl mx-auto">
            A modern ecommerce platform built for efficiency, reliability, and a seamless customer experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-sm border border-border
                         transition-all duration-300 hover:shadow-md hover:-translate-y-1
                         group"
            >
              <div className="mb-6">
                <div
                  className="w-14 h-14 rounded-xl
                             bg-primary/10
                             flex items-center justify-center
                             transition-transform duration-300 group-hover:scale-105"
                >
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>

              <p className="text-text-soft leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
