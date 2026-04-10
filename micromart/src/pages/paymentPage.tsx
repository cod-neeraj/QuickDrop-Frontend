import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ProductCard } from "../components/ProductCard";
import { ShoppingCart, ShoppingBag } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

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

interface UserAddress {
  id: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  isDefault: boolean;
}

type DeliveryMode = "DELIVERY" | "SELF_PICKUP";

/* -------------------- CONSTANTS -------------------- */

const GST_PERCENT = 0;
const DELIVERY_CHARGE = 15;

/* -------------------- COMPONENT -------------------- */

const PaymentPage = () => {
  const [cart, setCart] = useState<SellerCart[]>([]);
  const [addresses, setAddresses] = useState<UserAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  const phoneNumber = localStorage.getItem("phoneNumber") || "";
  const selectedCart: SellerCart[] | undefined = location.state?.selectedCart;

  /* -------------------- LOAD CART -------------------- */
  useEffect(() => {
    if (!selectedCart || selectedCart.length === 0) {
      setError("No cart data found. Please go back to cart.");
      setLoading(false);
      return;
    }
    console.log("Received cart from previous page:", selectedCart[0].productDetails[0].variantId);
    setCart(selectedCart);
    setLoading(false);
  }, [selectedCart]);

  /* -------------------- FETCH ADDRESSES -------------------- */
  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const res = await axios.get(
          "http://localhost:9090/customer/getAddressList",
          { withCredentials: true }
        );

        const list: UserAddress[] = res.data.data || [];
        setAddresses(list);

        const def = list.find((a) => a.isDefault);
        setSelectedAddressId(def?.id || null);
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      }
    };

    fetchAddresses();
  }, []);

  /* -------------------- FLATTEN PRODUCTS -------------------- */
  const flatProducts = useMemo(
    () => cart.flatMap((s) => s.productDetails),
    [cart]
  );

  /* -------------------- UPDATE QUANTITY (DELTA) -------------------- */
  const handleUpdateQuantity = async (productId: string, delta: number) => {
    try {
      console.log("Updating quantity for", productId, "by", delta);
      const res = await axios.put(
        `http://localhost:9091/product/updateQuantity/${productId}/${delta}`
      );
      if (res.status !== 200) throw new Error("Failed to update quantity"); 

      
      setCart((prev) =>
        prev.map((seller) => ({
          ...seller,
          productDetails: seller.productDetails.map((p) =>
            p.variantId === productId
              ? { ...p, quantity: p.quantity - delta }
              : p
          ),
        }))
      );
    } catch (err) {
      console.error("Quantity update failed:", err);
    }
  };

  /* -------------------- REMOVE PRODUCT -------------------- */
  const handleRemove = async (productId: string) => {
    try {
      await axios.delete("http://localhost:9090/user/deleteOrder", {
        data: { productId },
        withCredentials: true,
      });

      setCart((prev) =>
        prev
          .map((seller) => ({
            ...seller,
            productDetails: seller.productDetails.filter(
              (p) => p.productId !== productId
            ),
          }))
          .filter((s) => s.productDetails.length > 0)
      );
    } catch (err) {
      console.error("Remove failed:", err);
    }
  };

  /* -------------------- PRICE CALCULATION -------------------- */

  const subtotal = flatProducts.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const discount = subtotal > 500 ? 50 : 0;

  const deliveryCharge =
    deliveryMode === "DELIVERY" ? DELIVERY_CHARGE : 0;

  const gstAmount =
    (subtotal - discount + deliveryCharge) * GST_PERCENT;

  const total =
    subtotal - discount + deliveryCharge + gstAmount;

  /* -------------------- BUILD SELLER MAP -------------------- */
  const buildSellerInfoMap = () => {
    const map: Record<string, any> = {};

    cart.forEach((seller) => {
      map[seller.sellerId] = {
        seller: {
          sellerId: seller.sellerId,
          name: seller.name,
          shopName: seller.shopName,
          street: seller.street,
          city: seller.city,
          state: seller.state,
        },
        products: seller.productDetails.map((p) => ({
          productId: p.productId,
          name: p.name,
          type: p.type,
          brand: p.brand,
          color: p.color,
          attribute: p.attribute,
          price: p.price,
          quantity: p.quantity,
        })),
      };
    });

    return map;
  };

  /* -------------------- PLACE ORDER + PAYMENT -------------------- */
  const makeOrderInbackend = async () => {
    if (!deliveryMode) {
      alert("Please select a delivery method");
      return;
    }

    if (deliveryMode === "DELIVERY" && !selectedAddressId) {
      alert("Please select a delivery address");
      return;
    }

    try {
      const payload = {
        userId: phoneNumber,
        userName: phoneNumber,
        deliveryMode,
        deliveryAddressId:
          deliveryMode === "DELIVERY" ? selectedAddressId : null,

        totalAmount: total,

        sellers: buildSellerInfoMap(),
      };

      console.log("Order payload:", payload);

      const response = await axios.post(
        "http://localhost:9090/customer/placeOrder",
        payload,
        { withCredentials: true }
      );

      const razorOrder = response.data;

      const options = {
        key: "rzp_test_RCgIisrOC2BWbt",
        amount: razorOrder.amount,
        currency: razorOrder.currency,
        name: "Micromart Store",
        description: "Checkout Payment",
        order_id: razorOrder.razorpayId,
        prefill: {
          name: "Customer",
          contact: phoneNumber,
        },
        handler: async (resp: any) => {
          const verifyPayload = {
            ...resp,
            orderId: razorOrder.orderId,
            username: razorOrder.phoneNumber,
          };

          const verifyRes = await axios.post(
            "http://localhost:9000/payment/verifyPayment",
            verifyPayload,
            { withCredentials: true }
          );

          if (verifyRes.data.status === "success") {
            navigate("/orderDetails/" + razorOrder.orderId);
          } else {
            alert("Payment verification failed");
          }
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Order + Payment failed:", err);
      alert("Failed to initiate payment");
    }
  };

  /* -------------------- STATES -------------------- */
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  /* -------------------- UI -------------------- */
  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* CART */}
          <div className="lg:col-span-2">
            {cart.map((seller) => (
              <div
                key={seller.sellerId}
                className="mb-6 border rounded-xl p-4 bg-white"
              >
                <h3 className="font-bold mb-3">{seller.shopName}</h3>

                {seller.productDetails.map((product) => (
                  <ProductCard
                    key={product.productId}
                    productId={product.productId}
                    name={product.name}
                    type={product.type}
                    brand={product.brand}
                    color={product.color}
                    attribute={product.attribute}
                    price={product.price}
                    quantity={product.quantity}
                    defaultImage={product.defaultImage}
                    onIncrease={() =>
                      handleUpdateQuantity(product.variantId, -1)
                    }
                    onDecrease={() =>
                      product.quantity > 1 &&
                      handleUpdateQuantity(product.variantId, +1)
                    }
                    onRemove={() => handleRemove(product.productId)}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* RIGHT PANEL */}
          <div className="space-y-6">

            {/* DELIVERY MODE */}
            <div className="p-6 rounded-xl border bg-white">
              <h2 className="font-bold mb-3">Delivery Method</h2>

              <label className="block mb-2 cursor-pointer">
                <input
                  type="radio"
                  checked={deliveryMode === "DELIVERY"}
                  onChange={() => setDeliveryMode("DELIVERY")}
                  className="mr-2"
                />
                Delivery by delivery partner
              </label>

              <label className="block cursor-pointer">
                <input
                  type="radio"
                  checked={deliveryMode === "SELF_PICKUP"}
                  onChange={() => setDeliveryMode("SELF_PICKUP")}
                  className="mr-2"
                />
                I will pick it up myself
              </label>
            </div>

            {/* ADDRESS */}
            {deliveryMode === "DELIVERY" && (
              <div className="p-6 rounded-xl border bg-white">
                <h2 className="font-bold mb-3">Delivery Address</h2>

                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`block p-3 border rounded cursor-pointer mb-2 ${
                      selectedAddressId === addr.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="mr-2"
                    />
                    {addr.street}, {addr.city}, {addr.state}
                  </label>
                ))}
              </div>
            )}

            {/* PRICE SUMMARY */}
            <div className="p-6 rounded-xl border bg-white">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹ {subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹ {discount.toFixed(2)}</span>
                </div>
              )}

              {deliveryMode === "DELIVERY" && (
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>₹ {deliveryCharge.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹ {gstAmount.toFixed(2)}</span>
              </div>

              <hr className="my-3" />

              <div className="flex justify-between font-bold">
                <span>Total Payable</span>
                <span>₹ {total.toFixed(2)}</span>
              </div>

              <button
                onClick={makeOrderInbackend}
                className="w-full mt-4 flex items-center justify-center gap-2 rounded-lg bg-blue-600 text-white py-3 font-semibold hover:bg-blue-700"
              >
                <ShoppingBag className="h-5 w-5" />
                Proceed to Checkout
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
