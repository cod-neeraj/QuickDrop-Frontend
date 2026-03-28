interface ProductData {
  id: number;
  productId: string;
  name: string;
  type: string;
  brand: string;
  color: string;
  attribute: string;
  price: number;
  quantity: number;
}

export const ProductCard = ({
  name,
  brand,
  color,
  attribute,
  price,
  quantity,
}: ProductData) => {
  return (
    <div className="p-4 flex gap-4 border rounded-lg bg-white shadow">
      <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center">
        <span className="text-gray-400 text-xs">No Image</span>
      </div>

      <div className="flex-1">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-gray-500">
          {brand} • {color} • {attribute}
        </p>

        <div className="flex justify-between mt-2">
          <p className="text-sm text-gray-500">Qty: {quantity}</p>
          <p className="font-bold text-blue-600">₹{price}</p>
        </div>
      </div>
    </div>
  );
};
