import React from "react";
import { Star, ShoppingCart } from "lucide-react";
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

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">You Might Also Like</h2>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendedProducts.map((product) => (
          <div
            key={product.id}
            className="group border border-border/50 rounded-2xl p-4 hover:shadow-[var(--shadow-card)] transition-all duration-300 bg-card text-card-foreground"
          >
            {/* Product Image */}
            <div className="aspect-square bg-product-cream rounded-lg overflow-hidden mb-4 border border-border/30">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-3">
              <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-product-gold text-product-gold"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground">${product.price}</span>
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              </div>

              {/* Add to Cart Button */}
              <button
                className="w-full flex justify-center items-center py-2 rounded-md text-sm font-medium 
                bg-[var(--gradient-primary)] text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <button
          className="border border-border text-foreground px-6 py-2 rounded-md text-sm font-medium 
          hover:bg-muted transition-colors"
        >
          View All Products
        </button>
      </div>
    </div>
  );
};

export default RecommendedProducts;
