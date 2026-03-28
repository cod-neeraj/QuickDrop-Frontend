import ProductCard from "./ProductCard";
import type { RecommendedProduct } from "./ProductCard"; // ✅ type-only import
import placeholderImg from "../../assets/download.jpg";

interface ProductSectionProps {
  products: RecommendedProduct[];
}

const ProductSection = ({ products }: ProductSectionProps) => {
  return (
    <section className="py-12 bg-[#F5F0CD]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#3674B5] mb-2">
            BEST Product Near YOU
          </h2>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-600">
            No best products found nearby.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.productId}
                product={{
                  ...product,
                  defaultImageUrl: product.defaultImageUrl || placeholderImg,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
