import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../../components/dashBoardLayout";
import { Heart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* -------------------- TYPES -------------------- */

interface WishlistProduct {
  productId: string;
  name: string;
  type: string;
  brand: string;
  defaultImage: string;
}

/* -------------------- COMPONENT -------------------- */

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* -------------------- FETCH WISHLIST -------------------- */

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await axios.get(
          "http://localhost:9090/customer/getWishlistProduct",
          { withCredentials: true }
        );

        setWishlistItems(res.data || []);
      } catch (err) {
        console.error("Failed to fetch wishlist:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  /* -------------------- REMOVE FROM WISHLIST (Optional) -------------------- */

  const handleRemove = async (productId: string) => {
    try {
      await axios.delete(
        "http://localhost:9090/customer/remove-product-from-wishList",
        {
          data: { productId },
          withCredentials: true,
        }
      );

      setWishlistItems((prev) =>
        prev.filter((item) => item.productId !== productId)
      );
    } catch (err) {
      console.error("Remove failed:", err);
    }
  };

  /* -------------------- STATES -------------------- */

  if (loading) {
    return (
      
        <div className="p-8 text-center">Loading wishlist...</div>
    
    );
  }

  return (
      <div className="space-y-6">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-lg p-6">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-[#FADA7A]" fill="currentColor" />
            <div>
              <h1 className="text-3xl font-bold">My Wishlist</h1>
              <p className="text-blue-100">
                {wishlistItems.length} item(s) saved
              </p>
            </div>
          </div>
        </div>

        {/* LIST */}
        {wishlistItems.length > 0 ? (
          <div className="bg-white rounded-lg border shadow-sm divide-y">

            {wishlistItems.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition"
              >
                {/* LEFT: Image + Info */}
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => navigate(`/product/${item.productId}`)}
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
                    <img
                      src={item.defaultImage}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.brand} • {item.type}
                    </p>
                  </div>
                </div>

                {/* RIGHT: Actions */}
                <div className="flex items-center gap-3">

                  <button
                    onClick={() =>
                      navigate(`/product/${item.productId}`)
                    }
                    className="px-4 py-2 text-sm bg-[#578FCA] text-white rounded hover:bg-[#3674B5]"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="p-2 rounded text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              </div>
            ))}

          </div>
        ) : (
          /* EMPTY STATE */
          <div className="bg-white text-center py-16 rounded-lg border shadow-sm">
            <Heart size={36} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Your wishlist is empty
            </h3>
            <p className="text-gray-500 mb-6">
              Save items you love for later.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-[#578FCA] hover:bg-[#3674B5] text-white px-6 py-2 rounded"
            >
              Start Shopping
            </button>
          </div>
        )}

      </div>
  );
};

export default Wishlist;
