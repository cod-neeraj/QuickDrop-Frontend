

import React from "react";

interface ProductCardProps {
  id: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number; // 0 - 5
  onAddToCart: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  brand,
  image,
  price,
  originalPrice,
  rating,
  onAddToCart,
}) => {
  return (
    <div className="border rounded-xl shadow-sm p-3 hover:shadow-md transition bg-white flex flex-col">
      <div className="w-full h-48 overflow-hidden rounded-lg">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
      </div>

      <div className="mt-3 flex-1 flex flex-col">
        <p className="text-sm text-gray-500">{brand}</p>
        <h3 className="font-semibold text-gray-800 line-clamp-2">{name}</h3>

        <div className="flex items-center mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>
              {i < rating ? "⭐" : "☆"}
            </span>
          ))}
          <span className="text-sm text-gray-600 ml-1">({rating})</span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-800">₹{price}</span>
          {originalPrice && (
            <span className="text-sm line-through text-gray-400">
              ₹{originalPrice}
            </span>
          )}
        </div>

        <button
          onClick={() => onAddToCart(id)}
          className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
