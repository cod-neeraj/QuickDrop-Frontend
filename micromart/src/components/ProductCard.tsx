import { Minus, Plus, Trash2 } from "lucide-react";

/* -------------------- PROPS -------------------- */

interface ProductCardProps {
  productId: string;
  name: string;
  type: string;
  brand: string;
  color: string;
  attribute: string;
  price: number;
  defaultImage: string;
  quantity: number;

  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

/* -------------------- COMPONENT -------------------- */

export function ProductCard({
  name,
  type,
  brand,
  color,
  attribute,
  price,
  quantity,
  defaultImage,
  onIncrease,
  onDecrease,
  onRemove,
}: ProductCardProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all">
      {/* Product Image */}
      <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={defaultImage}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
          <p className="text-gray-500 text-sm">
            {type} • {brand} • {color} • {attribute}
          </p>
        </div>

        {/* Price and Quantity */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-blue-600 font-bold text-lg">
              ₹ {price.toFixed(2)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Decrease */}
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 transition disabled:opacity-50"
              onClick={onDecrease}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="w-8 text-center font-medium">{quantity}</span>

            {/* Increase */}
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 transition"
              onClick={onIncrease}
            >
              <Plus className="h-4 w-4" />
            </button>

            {/* Remove */}
            <button
              className="h-8 w-8 flex items-center justify-center rounded-md text-red-600 hover:bg-red-100 transition ml-3"
              onClick={onRemove}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
