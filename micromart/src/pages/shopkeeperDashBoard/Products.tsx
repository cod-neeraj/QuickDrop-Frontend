import { useState, useEffect } from "react";
import {
  Package,
  Plus,
  Search,
  Filter,
  Download,
} from "lucide-react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

/* ---------------- Types ---------------- */

interface Product {
  productId: string;
  name: string;
  type: string;
  brand: string;
  productCategory: string;
  createdAt: string;
  updatedAt: string;
  defaultImageUrl: string;
  defaultPrice: number;
}

/* ================= Component ================= */

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalPages, setTotalPages] = useState(1);

  const productsPerPage = 8;
  const navigate = useNavigate();
  const url = useLocation();

  /* -------- Fetch Products -------- */

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:9090/seller/getBasicProductDetails",
          {
            params: {
              page: currentPage - 1,
              size: productsPerPage,
            },
            withCredentials: true,
          }
        );

        if (response.data.success) {
          setProducts(response.data.data);
        } else {
          console.error("API returned failure:", response.data.message);
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [currentPage]);

  /* -------- Filter -------- */

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.productId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* ---------- Header ---------- */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-[#3674B5]" />
          <h1 className="text-xl font-semibold text-[#3674B5]">
            Products
          </h1>
        </div>

        <button
          onClick={() => navigate(`${url.pathname}/add`)}
          className="flex items-center gap-2 bg-[#3674B5] text-white px-4 py-2 rounded-lg hover:bg-[#578FCA] transition"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* ---------- Search & Actions ---------- */}
      <Section>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              placeholder="Search by product name or ID"
              className="w-full border rounded-lg pl-10 py-2 text-sm focus:outline-none focus:border-[#3674B5]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <ActionButton icon={<Filter className="h-4 w-4" />} label="Filter" />
            <ActionButton icon={<Download className="h-4 w-4" />} label="Export" />
          </div>
        </div>
      </Section>

      {/* ---------- Products Grid ---------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.productId}
            className="border rounded-xl p-4 bg-white hover:shadow-md transition flex flex-col"
          >
            {/* Image */}
            <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gray-100">
              {product.defaultImageUrl ? (
                <img
                  src={product.defaultImageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Package className="h-10 w-10 text-[#3674B5]" />
                </div>
              )}
            </div>

            {/* Info */}
            <h3 className="text-sm font-semibold truncate">
              {product.name}
            </h3>

            <p className="text-xs text-gray-500 mb-2">
              ID: {product.productId}
            </p>

            <div className="text-xs space-y-1 mb-4">
              <Row label="Price" value={`₹${product.defaultPrice}`} />
              <Row label="Brand" value={product.brand} />
              <Row label="Category" value={product.productCategory} />
              <Row label="Type" value={product.type} />
            </div>

            {/* Action Buttons */}
            <div className="mt-auto flex gap-2">
              <button
                onClick={() =>
                  navigate(`/product/${product.productId}`)
                }
                className="flex-1 text-xs bg-[#3674B5] text-white py-2 rounded-lg hover:bg-[#578FCA] transition"
              >
                View Page
              </button>
               <button
                onClick={() =>
                  navigate(`/product/${product.productId}`)
                }
                className="flex-1 text-xs bg-[#3674B5] text-white py-2 rounded-lg hover:bg-[#578FCA] transition"
              >
                Update
              </button>

              <button
                onClick={() =>
                  navigate(`/seller/products/${product.productId}/stats`)
                }
                className="flex-1 text-xs border border-[#3674B5] text-[#3674B5] py-2 rounded-lg hover:bg-[#F5F0CD] transition"
              >
                View Stats
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- Empty State ---------- */}
      {filteredProducts.length === 0 && (
        <Section className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-1">
            No products found
          </h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search or add a new product.
          </p>
        </Section>
      )}
    </div>
  );
};

/* ================= Reusable UI ================= */

const Section = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`border rounded-xl p-4 bg-white ${className}`}>
    {children}
  </div>
);

const ActionButton = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <button className="flex items-center gap-2 border rounded-lg px-3 py-2 text-sm hover:bg-[#F5F0CD] transition">
    {icon}
    {label}
  </button>
);

const Row = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex justify-between">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
);

export default Products;
