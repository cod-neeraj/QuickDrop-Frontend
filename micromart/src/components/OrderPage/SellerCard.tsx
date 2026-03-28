import { Store, Truck } from "lucide-react";
import { ProductCard } from "./ProductCard";

/* ---------- Types ---------- */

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

interface SellerData {
  id: number;
  sellerId: string;
  name: string;
  shopName: string;
  street: string;
  city: string;
  state: string;
  orderStatus: string;
  deliveryBoyStatus: string;
  productDetailsInfo: ProductData[];
}

/* ---------- Helpers ---------- */

const getStatusColor = (status?: string) => {
  if (!status) return "text-gray-500";

  switch (status.toUpperCase()) {
    case "PLACED":
      return "text-orange-500";
    case "PACKED":
      return "text-blue-500";
    case "PICKEDUP":
    case "OUT_FOR_DELIVERY":
      return "text-indigo-600";
    case "DELIVERED":
      return "text-green-600";
    case "CANCELLED":
    case "FAILED":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
};

/* ---------- Component ---------- */

export const SellerCard = ({
  name,
  shopName,
  street,
  city,
  state,
  orderStatus,
  deliveryBoyStatus,
  productDetailsInfo,
}: SellerData) => {
  return (
    <div className="p-5 border rounded-xl bg-white space-y-4">

      {/* Seller Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Store className="w-6 h-6 text-blue-600" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{shopName}</h3>
          <p className="text-sm text-gray-600">Seller: {name}</p>
          <p className="text-xs text-gray-500">
            {street}, {city}, {state}
          </p>
        </div>
      </div>

      {/* Status Section */}
      <div className="grid sm:grid-cols-2 gap-4 text-sm bg-gray-50 p-3 rounded-lg">
        <div>
          <p className="text-gray-500">Seller Order Status</p>
          <p className={`font-semibold ${getStatusColor(orderStatus)}`}>
            {orderStatus || "—"}
          </p>
        </div>

        <div className="flex gap-2 items-start">
          <Truck className="w-4 h-4 mt-1 text-gray-500" />
          <div>
            <p className="text-gray-500">Delivery Status</p>
            <p className={`font-semibold ${getStatusColor(deliveryBoyStatus)}`}>
              {deliveryBoyStatus || "Not Assigned"}
            </p>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-3">
        {productDetailsInfo?.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};
