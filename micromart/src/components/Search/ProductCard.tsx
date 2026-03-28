import { Star, ShoppingCart, Heart } from "lucide-react";

export interface RecommendedProduct {
  productId: number;
  name: string;
  type: string;
  brand: string;
  defaultImageUrl: string;
}

interface ProductCardProps {
  product: RecommendedProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { name, brand, type, defaultImageUrl } = product;

  return (
    <div className="group overflow-hidden border border-gray-200 rounded-lg bg-[#F5F0CD] hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-56">
        <img
          src={defaultImageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button className="absolute top-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Info Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <h3 className="text-[#3674B5] font-semibold text-lg mb-1 line-clamp-1">{name}</h3>
        <p className="text-gray-700 text-sm mb-2 line-clamp-1">
          {brand} • {type}
        </p>
        <p className="text-sm text-gray-500 mb-3">{productCategory}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(ratings) ? "text-[#FADA7A] fill-[#FADA7A]" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-700 ml-1">({ratings.toFixed(1)})</span>
        </div>

        {/* Quantity + Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm text-gray-600">In stock: {quantity}</span>
          <button className="flex items-center gap-2 bg-[#FADA7A] hover:bg-yellow-400 text-[#333] px-3 py-2 rounded-md font-semibold transition-colors">
            <ShoppingCart className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
