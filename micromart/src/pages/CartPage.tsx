import { useEffect, useState } from "react";
import axios from "axios";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* -------------------- TYPES -------------------- */

interface CartProductDetails {
  productId: string;
  variantId: string;
  name: string;
  type: string;
  brand: string;
  color: string;
  attribute: string;
  price: number;
  quantity: number;
  defaultImage: string;
}

interface SellerCart {
  sellerId: string;
  name: string;
  shopName: string;
  street: string;
  city: string;
  state: string;
  productDetails: CartProductDetails[];
}

/* -------------------- COMPONENT -------------------- */

const CartPage = () => {
  const [cart, setCart] = useState<SellerCart[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Track selected products (key = sellerId + productId + attribute)
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const navigate = useNavigate();

  /* -------------------- FETCH CART -------------------- */
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(
          "http://localhost:9090/customer/getProductListCart",
          { withCredentials: true }
        );

        console.log("Cart data:", res.data);
        setCart(res.data.data || []);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  /* -------------------- CHECKBOX TOGGLE -------------------- */
  const toggleSelect = (key: string) => {
    setSelected((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  /* -------------------- PLACE ORDER -------------------- */
  const handlePlaceOrder = () => {
    const selectedCart: SellerCart[] = [];

    cart.forEach((seller) => {
      const products = seller.productDetails.filter((product) => {
        const key = `${seller.sellerId}-${product.productId}-${product.attribute}`;
        return selected[key];
      });

      if (products.length > 0) {
        selectedCart.push({
          ...seller,
          productDetails: products,
        });
      }
    });

    if (selectedCart.length === 0) {
      alert("Please select at least one product");
      return;
    }

    // 👉 Send selected data to PaymentPage
    navigate("/order", {
      state: {
        selectedCart,
      },
    });
  };

  /* -------------------- STATES -------------------- */

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-600">
        Loading your cart...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center text-red-500">
        {error}
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        Your cart is empty
      </div>
    );
  }

  /* -------------------- UI -------------------- */

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <ShoppingCart className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold">Your Cart</h1>
        </div>

        {/* Seller-wise cart */}
        <div className="space-y-8">
          {cart.map((seller) => (
            <div
              key={seller.sellerId}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              {/* Seller Info */}
              <div className="mb-4 rounded-lg bg-gray-100 p-3">
                <h2 className="text-lg font-semibold">
                  {seller.shopName}
                </h2>
                <p className="text-sm text-gray-600">
                  {seller.name} · {seller.city}, {seller.state}
                </p>
              </div>

              {/* Products */}
              <div className="space-y-4">
                {seller.productDetails.map((product) => {
                  const key = `${seller.sellerId}-${product.productId}-${product.attribute}`;

                  return (
                    <div
                      key={key}
                      className="flex items-start gap-4 border rounded-lg p-3"
                    >
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        className="mt-2 h-4 w-4"
                        checked={!!selected[key]}
                        onChange={() => toggleSelect(key)}
                      />

                      <img
                        src={product.defaultImage}
                        alt={product.name}
                        className="h-20 w-20 rounded-md object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold">{product.name}</h3>

                        <p className="text-sm text-gray-600">
                          {product.brand} · {product.type}
                        </p>

                        <p className="text-sm text-gray-600">
                          Color: {product.color} | {product.attribute}
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          Qty: {product.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* PLACE ORDER BUTTON */}
        <div className="mt-10 flex justify-end">
          <button
            onClick={handlePlaceOrder}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            <ShoppingBag className="h-5 w-5" />
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
