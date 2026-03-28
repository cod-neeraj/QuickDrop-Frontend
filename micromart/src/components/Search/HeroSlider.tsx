import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBanner from "../../assets/download.jpg";
import ProductSection from "./ProductSection";
import SellerSection from "./SellerSection";
import noSalesIllustration from "../../assets/no-productFound.png";
import EmptyStateNoProducts from "./noProductsNearYou";
import EmptyStateNoSeller from "./noSellerNearYou";

interface Sale {
  imageUrl?: string;
  shopName?: string | null;
  shopAddress?: string | null;
  heading?: string;
  description?: string | null;
 startDate?: string | null;
 endDate?: string | null;
}

interface RecommendedProduct {
  productId: number;
  name: string;
  type: string;
  brand: string;
  defaultImageUrl: string;
}

interface BestSeller {
  sellerId: string;
  name: string;
  shopName: string;
  street: string;
  city: string;
  imageUrls: string[];
}

const HeroSlider = () => {
  const [slides, setSlides] = useState<Sale[]>([]);
  const [recommendedProducts, setRecommendedProducts] = useState<RecommendedProduct[]>([]);
  const [bestSellerProducts, setBestSellerProducts] = useState<BestSeller[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredSlide, setHoveredSlide] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getLocation = () => {
      const raw = localStorage.getItem("userLocation");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        lat: parsed.latitude,
        lon: parsed.longitude,
      };
    };

    const fetchSales = async () => {
      try {
        const loc = getLocation();

        if (!loc?.lat || !loc?.lon) {
          setSlides([]);
          setError("Location not available");
          return;
        }

        const res = await fetch(
          `http://localhost:9091/user/api/sales/nearby?lat=${loc.lat}&lon=${loc.lon}`
        );

        const response = await res.json();
        console.log("Sales response:", response);

        if (!response.success) {
          setSlides([]);
          setError(response.message || "Failed to load sales");
          return;
        }

        const salesArray: Sale[] = response.data ?? [];
        setSlides(salesArray.slice(0, 5));

        if (salesArray.length === 0) {
          setError("No sales in your area");
        }

      } catch (err) {
        console.error(err);
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };


    const fetchBestSellers = async () => {
      try {
        const loc = getLocation();
        if (!loc?.lat || !loc?.lon) return;

        const res = await fetch(
          `http://localhost:9090/seller/bestSeller/${loc.lon}/${loc.lat}`
        );
        const data = await res.json();
        setBestSellerProducts(data.list2 ?? []);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchBestProducts = async () => {
      try {
        const loc = getLocation();
        if (!loc?.lat || !loc?.lon) return;

        const res = await fetch(
          `http://localhost:9091/product/bestProuct/${loc.lon}/${loc.lat}`
        );
        const data = await res.json();
        setRecommendedProducts(data.list2 ?? []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSales();
    fetchBestSellers();
    fetchBestProducts();
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % slides.length),
      6000
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="bg-background">

      {/* HERO SLIDER */}
      <div className="relative max-w-7xl mx-auto px-4 mb-12">
        <div className="relative h-[360px] md:h-[420px] lg:h-[500px]
                        overflow-hidden rounded-2xl border border-border shadow-sm">

          {loading ? (
            <div className="h-full flex items-center justify-center text-text-soft text-lg">
              Loading sales...
            </div>
          ) : slides.length > 0 ? (
            slides.map((slide, index) => {
              const position = index - currentSlide;

              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(${position * 100}%)` }}
                  onMouseEnter={() => setHoveredSlide(index)}
                  onMouseLeave={() => setHoveredSlide(null)}
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${slide.imageUrl || heroBanner})`,
                    }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-background/60" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex items-center justify-center">
                    <div className="max-w-3xl text-center px-6">

                      <div
                        className={`transition-all duration-300 ease-in-out
                          ${hoveredSlide === index
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-4"
                          }`}
                      >
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl
                                       font-bold text-primary mb-2">
                          {slide.heading || "Special Offer"}
                        </h2>

                        <p className="text-foreground text-lg font-medium">
                          {slide.shopName || "Nearby Store"}
                        </p>

                        <p className="text-text-soft text-sm mt-1">
                          {slide.shopAddress || "Location not available"}
                        </p>
                      </div>

                      {hoveredSlide !== index && (
                        <p className="mt-12 text-text-soft text-sm">
                          Hover to view details
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <img
                src={noSalesIllustration}
                alt="No sales"
                className="w-full max-w-sm mb-6"
              />
              <p className="text-xl font-semibold text-foreground">
                No sales available near you
              </p>
              <p className="text-text-soft mt-1">
                Explore popular products and sellers below
              </p>
            </div>
          )}

          {/* Controls */}
          {slides.length > 0 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2
                           p-3 rounded-full
                           bg-primary/20 text-foreground
                           hover:bg-primary/30 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2
                           p-3 rounded-full
                           bg-primary/20 text-foreground
                           hover:bg-primary/30 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* EMPTY STATES */}
      {recommendedProducts.length === 0 && <EmptyStateNoProducts />}
      {bestSellerProducts.length === 0 && <EmptyStateNoSeller />}

      {/* SECTIONS */}
      <ProductSection products={recommendedProducts} />
      <SellerSection sellers={bestSellerProducts} />
    </div>
  );
};

export default HeroSlider;
