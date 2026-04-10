import { Star, ShoppingCart, Heart } from "lucide-react";

export interface RecommendedProduct {
  productId: number;
  name: string;
  type: string;
  brand: string;
  productCategory: string;
  defaultImageUrl: string;
  defaultPrice: number;
  ratings: number;
  score: number;
}

interface ProductCardProps {
  product: RecommendedProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const {
    name,
    brand,
    type,
    defaultImageUrl,
    defaultPrice,
    ratings,
    productCategory,
  } = product;

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col">
      
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={defaultImageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow opacity-0 group-hover:opacity-100 transition">
          <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
        </button>

        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {productCategory}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">

        {/* Title */}
        <h3 className="text-gray-900 font-semibold text-lg line-clamp-1">
          {name}
        </h3>

        {/* Brand + Type */}
        <p className="text-sm text-gray-500 mb-2">
          {brand} • {type}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(ratings)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-1">
            {ratings.toFixed(1)}
          </span>
        </div>

        {/* Price */}
        <div className="text-xl font-bold text-[#3674B5] mb-4">
          ₹{defaultPrice}
        </div>

        {/* CTA */}
        <button className="mt-auto flex items-center justify-center gap-2 bg-[#3674B5] hover:bg-[#2f5f94] text-white py-2.5 rounded-lg font-medium transition">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;