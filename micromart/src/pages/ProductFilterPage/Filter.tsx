import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FilterSidebar } from "./FilterSideBar";
import { ProductCard } from "./Productcard";
import { Grid3x3, List } from "lucide-react";
import EmptyState from "../NotFound/noProductfFound";

/* -------------------- TYPES -------------------- */

interface ProductCardProps {
  id: string;
  name: string;
  type: string;
  brand: string;
  rating: number;
  category: string;
  imageUrl: string;
  quantity: number;
}

interface ProductSearchRequest {
  query: string;
  minPrice?: number;
  maxPrice?: number;
  distance?: number;
}

interface FiltersState {
  attributes?: Record<string, string[]>;
  colors?: string[];
  brands?: string[];
}

/* -------------------- CONSTANTS -------------------- */

const SIDEBAR_WIDTH = 280;

/* -------------------- COMPONENT -------------------- */

const Index: React.FC = () => {
  const { query: queryParam } = useParams<{ query: string }>();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pageNumber, setPageNumber] = useState(0);

  const [products, setProducts] = useState<ProductCardProps[]>([]);
  const [filters, setFilters] = useState<FiltersState>({});
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(false);

  const [activeFilterModel, setActiveFilterModel] =
    useState<ProductSearchRequest>({
      query: queryParam || "",
      minPrice: 0,
      maxPrice: 1000,
      distance: 5,
    });

  /* -------------------- FETCH PRODUCTS -------------------- */

  const fetchProducts = async (
    filterModel: ProductSearchRequest,
    page: number
  ) => {
    try {
      setLoading(true);

      let lat = 0.0;
      let lon = 0.0;
      const locationData = localStorage.getItem("userLocation");

      if (locationData) {
        const parsed = JSON.parse(locationData);
        lat = Number(parsed.latitude) || 0.0;
        lon = Number(parsed.longitude) || 0.0;
      }

      const res = await fetch(
        `http://localhost:9091/product/searchProducts/${page}/${lon}/${lat}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(filterModel),
        }
      );

      const response = await res.json();
      console.log("Search Products response:", response);

      if (response.success === false) {
        setProducts([]);
        setTotalPages(0);
        setFilters({ attributes: {}, colors: [], brands: [] });
        return;
      }

      // ✅ IMPORTANT: do NOT clear old products before new ones arrive
      setProducts(response.data?.content?.content || []);
      setTotalPages(response.data?.content?.totalPages || 0);

      setFilters({
        attributes: response.data?.attributes || {},
        colors: response.data?.colors || [],
        brands: response.data?.brands || [],
      });
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- EFFECT: SEARCH / PAGINATION -------------------- */

  useEffect(() => {
    if (queryParam?.trim()) {
      const updatedFilters = { ...activeFilterModel, query: queryParam };
      setActiveFilterModel(updatedFilters);
      fetchProducts(updatedFilters, pageNumber);
    }
  }, [queryParam, pageNumber]);

  /* -------------------- APPLY FILTERS -------------------- */

  const handleApplyFilters = (filterData: {
    attributesQuery: string;
    minPrice: number;
    maxPrice: number;
    distance: number;
  }) => {
    const mergedQuery = [queryParam, filterData.attributesQuery]
      .filter(Boolean)
      .join(" ")
      .trim();

    const newFilters: ProductSearchRequest = {
      query: mergedQuery,
      minPrice: filterData.minPrice,
      maxPrice: filterData.maxPrice,
      distance: filterData.distance,
    };

    setActiveFilterModel(newFilters);
    setPageNumber(0);
    fetchProducts(newFilters, 0);
  };

  /* -------------------- RENDER -------------------- */

  return (
    <div className="min-h-screen">
      {/* -------------------- SIDEBAR -------------------- */}
      <div
        className="fixed top-[72px] left-0 h-[calc(100vh-72px)] overflow-y-auto border-r"
        style={{ width: SIDEBAR_WIDTH }}
      >
        <div className="p-4">
          <FilterSidebar filters={filters} onApply={handleApplyFilters} />
        </div>
      </div>

      {/* -------------------- MAIN CONTENT -------------------- */}
      <div className="pt-6  min-h-screen" style={{ marginLeft: SIDEBAR_WIDTH }}>
        <main className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">All Products</h2>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg border ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                <Grid3x3 size={16} />
              </button>

              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg border ${
                  viewMode === "list"
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* -------------------- PRODUCTS + LOADER -------------------- */}
          <div className="relative min-h-[300px]">
            {products.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                    : "flex flex-col gap-4"
                }
              >
                {products.map((p) => (
                  <ProductCard key={p.id} {...p} />
                ))}
              </div>
            ) : !loading ? (
              <EmptyState />
            ) : null}

            {/* Loader overlay */}
            {loading && (
              <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
                <div className="loader"></div>
              </div>
            )}
          </div>

          {/* -------------------- PAGINATION -------------------- */}
          <div className="mt-10 flex justify-center items-center gap-4">
            <button
              disabled={pageNumber === 0}
              onClick={() => setPageNumber((p) => Math.max(p - 1, 0))}
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
            >
              Back
            </button>

            <span className="text-sm text-gray-600">
              Page {pageNumber + 1} of {totalPages}
            </span>

            <button
              disabled={pageNumber + 1 >= totalPages}
              onClick={() => setPageNumber((p) => p + 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </main>
      </div>

      {/* -------------------- LOADER CSS -------------------- */}
      <style>{`
        .loader {
          width: 40px;
          height: 40px;
          border: 4px solid #e5e7eb;
          border-top-color: #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Index;
