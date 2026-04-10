import { useEffect, useState } from "react";
import axios from "axios";

import ProductCard from "./ProductCard";
import EmptyStateNoProducts from "./noProductsNearYou";
import EmptyStateNoSeller from "./noSellerNearYou";

import placeholderImg from "../../assets/download.jpg";
import BestSellerCard from "./SellerCard";

/* ================= TYPES ================= */

interface BestProductInfo {
  productId: string;
  name: string;
  type: string;
  brand: string;
  productCategory: string;
  defaultImageUrl: string | null;
  defaultPrice: number;
  ratings: number | null;
  score: number;
}

interface BestSellerInfo {
  sellerId: string;
  name: string;
  phoneNumber: string;
  thumbnailImage: string | null;
  shopName: string;
  timings: string;
  street: string;
  city: string;
  state: string;
}

interface RecommendationResponse {
  bestSellerInfoList: BestSellerInfo[] | null;
  bestProductInfoList: BestProductInfo[] | null;
}

/* ================= COMPONENT ================= */

const HomePage = () => {
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("phoneNumber") || " ";
  const storedLocation = localStorage.getItem("userLocation");
  let latitude: number | null = null;
  let longitude: number | null = null;

  if (storedLocation) {
    try {
      const parsed = JSON.parse(storedLocation);
      latitude = parsed.latitude;
      longitude = parsed.longitude;
    } catch (error) {
      console.error("Invalid location data in localStorage");
    }
  }
  console.log("User Location:", longitude, latitude);

  useEffect(() => {
    axios
      .get(`http://localhost:9090/customer/getRecommendationsList/${userId}/${longitude}/${latitude}`)
      .then((res) => setData(res.data))
      .catch((err) => {
        console.error("API Error:", err);
        setData(null);
      })
      .finally(() => setLoading(false));
    console.log(data);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-lg">
        Loading recommendations...
      </div>
    );
  }


  /* ===== SAFE DATA EXTRACTION ===== */
  const products = data?.bestProductInfoList || [];
  const normalizedProducts = products.map((p) => ({
    ...p,
    productId: Number(p.productId),
    defaultImageUrl: p.defaultImageUrl || placeholderImg,
    ratings: p.ratings ?? 0,
    name: p.name || "Unnamed Product",
    brand: p.brand || "Unknown Brand",
    type: p.type || "Unknown Type",
    productCategory: p.productCategory || "Uncategorized",
    defaultPrice: p.defaultPrice ?? 0,
  }));
  const sellers = data?.bestSellerInfoList || [];
  const normalizedSellers = sellers.map((s) => ({
    ...s,
    thumbnailImage: s.thumbnailImage || placeholderImg,
    name: s.name || "Unknown Owner",
    shopName: s.shopName || "Unnamed Shop",
    city: s.city || "Unknown City",
    state: s.state || "Unknown State",
    timings: s.timings || "Not Available",
  }));

  /* ================= RENDER ================= */

  return (
    <div className="bg-[#F5F0CD] min-h-screen">
<section className="py-12">
  <div className="container mx-auto px-4">

    <h2 className="text-3xl lg:text-4xl font-bold text-[#3674B5] mb-8 text-center">
      Best Products Near You
    </h2>

    {products.length === 0 ? (
      <EmptyStateNoProducts />
    ) : (
      <>
        {/* 🔥 SLIDER (TOP 5) */}
        <div className="overflow-x-auto flex gap-6 pb-6 scrollbar-hide">
          {normalizedProducts.slice(0, 5).map((product) => (
            <div
              key={product.productId}
              className="min-w-[260px] max-w-[260px] flex-shrink-0"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* 🧱 GRID (REST) */}
        {normalizedProducts.length > 5 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {normalizedProducts.slice(5).map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        )}
      </>
    )}
  </div>
</section>

<section className="py-12 bg-white">
  <div className="container mx-auto px-4">

    <h2 className="text-3xl lg:text-4xl font-bold text-[#3674B5] mb-8 text-center">
      Top Sellers Near You
    </h2>

    {sellers.length === 0 ? (
      <EmptyStateNoSeller />
    ) : (
      <>
        <div className="overflow-x-auto flex gap-6 pb-6 snap-x snap-mandatory scrollbar-hide">
          {normalizedSellers
            .slice(0, 5)
            .map((seller) => (
              <div
                key={seller.sellerId}
                className="min-w-[260px] max-w-[260px] flex-shrink-0 snap-start"
              >
                <BestSellerCard seller={seller} />
              </div>
            ))}
        </div>
        {normalizedSellers.length > 5 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {normalizedSellers.slice(5).map((seller) => (
              <BestSellerCard key={seller.sellerId} seller={seller} />
            ))}
          </div>
        )}
      </>
    )}
  </div>
</section>

    </div>
  );
};

export default HomePage;