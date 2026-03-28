import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  type: string;
  brand: string;
  rating: number;
  category: string;
  imageUrl: string;
  quantity: number;
}

export const ProductCard = ({
  id,
  name,
  type,
  brand,
  rating,
  category,
  imageUrl,
  quantity,
}: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${id}`)}
      className="group bg-white rounded-2xl border border-gray-200 hover:border-blue-500 
      shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Top badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 text-xs rounded-full font-medium shadow">
          {category}
        </span>

        {/* Stock badge */}
        {quantity < 10 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow">
            Low Stock
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Type */}
        <p className="text-xs uppercase text-blue-600 font-semibold tracking-wide">
          {type}
        </p>

        {/* Name */}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mt-1">
          {name}
        </h3>

        {/* Brand */}
        <p className="text-xs text-gray-500 mt-1">{brand}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-medium text-gray-800">
            {rating.toFixed(1)}
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom row */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm font-semibold text-gray-900">
            ₹999
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Add to cart");
            }}
            className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 text-white 
            hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};