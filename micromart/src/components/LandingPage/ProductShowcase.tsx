import { ArrowRight, Star, Clock } from "lucide-react";
import productsImage from "../../assets/landingpage.png";

const ProductShowcase = () => {
  const products = [
    {
      name: "Electronics & Gadgets",
      description: "Smart devices, accessories, and everyday tech essentials.",
      orders: "2,453",
      time: "3 min avg",
      rating: 4.9
    },
    {
      name: "Home Essentials",
      description: "Daily-use items curated for modern living.",
      orders: "1,892",
      time: "4 min avg",
      rating: 4.8
    },
    {
      name: "Fashion & Lifestyle",
      description: "Trending apparel and lifestyle products, ready to ship.",
      orders: "3,167",
      time: "2 min avg",
      rating: 4.9
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-10">

            <div className="space-y-5">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Product Categories
              </div>

              <h2 className="text-4xl font-bold text-foreground leading-tight">
                A Wide Range of Products,
                <span className="text-primary">
                  {" "}Designed for Speed
                </span>
              </h2>

              <p className="text-lg text-text-soft leading-relaxed max-w-xl">
                Discover a carefully curated catalog across multiple categories.
                Place orders quickly and reliably through a seamless shopping experience.
              </p>
            </div>

            {/* Categories List */}
            <div className="space-y-4">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg p-6 border border-border
                             hover:border-primary/20 hover:shadow-sm
                             transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>

                    <div className="flex items-center space-x-1 text-accent">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                  </div>

                  <p className="text-text-soft mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-primary font-medium">
                        {product.orders} orders
                      </span>

                      <div className="flex items-center text-text-soft">
                        <Clock className="w-3 h-3 mr-1" />
                        {product.time}
                      </div>
                    </div>

                    <button
                      className="inline-flex items-center gap-1 px-3 py-1.5
                                 rounded-md text-primary
                                 hover:bg-primary/10
                                 text-sm font-medium transition-colors"
                    >
                      View Category
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
                         bg-primary text-inverse text-lg font-medium
                         hover:bg-secondary transition-colors"
            >
              Browse Full Catalog
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-sm">
              <img
                src={productsImage}
                alt="Product categories preview"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-6 -right-6 bg-card rounded-xl p-6 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  10,000+
                </div>
                <div className="text-sm text-text-soft">
                  Products Available
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  24/7
                </div>
                <div className="text-sm text-text-soft">
                  Ordering Access
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
