import { ShoppingBag } from "lucide-react";

interface OrderSummaryProps {
  subtotal: number;
  discount: number;
  shipping: number;
}

export function OrderSummary({ subtotal, discount, shipping }: OrderSummaryProps) {

  
  const total = subtotal - discount + shipping;

  return (
    <div className="p-6 rounded-2xl shadow-sm border bg-white">
      <h2 className="mb-4 text-xl font-bold text-gray-800">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium text-gray-800">${subtotal.toFixed(2)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span className="font-medium">-${discount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className="font-medium text-gray-800">
            {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
          </span>
        </div>

        {/* Separator */}
        <div className="my-3 h-px bg-gray-200" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-blue-600">${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        className="mt-6 w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700 transition-colors"
      >
        <ShoppingBag className="h-5 w-5" />
        Proceed to Checkout
      </button>
    </div>
  );
}
