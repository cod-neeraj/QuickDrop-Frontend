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
      className="group bg-white rounded-2xl border border-gray-100 
      hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-50 flex items-center justify-center">
        <img
          src={imageUrl}
          alt={name}
          className="h-full object-contain group-hover:scale-105 transition"
        />

        {/* Category */}
        <span className="absolute top-2 left-2 text-[10px] px-2 py-1 bg-white rounded-full shadow">
          {category}
        </span>

        {/* Stock */}
        {quantity < 10 && (
          <span className="absolute top-2 right-2 text-[10px] px-2 py-1 bg-red-500 text-white rounded-full">
            Low
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3 space-y-1">
        <p className="text-[10px] uppercase text-gray-400">{brand}</p>

        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-gray-600">
            {rating.toFixed(1)}
          </span>
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-base font-semibold text-gray-900">
            ₹999
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="text-xs px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};