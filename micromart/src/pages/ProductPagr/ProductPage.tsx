import ProductGallery from "../../components/ProductPage/ProductGallery";
import ProductInfo from "../../components/ProductPage/ProductInfo";
import ProductSpecs from "../../components/ProductPage/ProductSpecs";
import CustomerReviews from "../../components/ProductPage/CustomerReviews";
import RecommendedProducts from "../../components/ProductPage/RecommendedProducts";
const ProductPage = () => {
  return (
    <div className="min-h-screen bg-[var(--gradient-subtle)]">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div className="space-y-6">
            <ProductGallery />
          </div>
          
          {/* Product Information */}
          <div className="space-y-6">
            <ProductInfo />
          </div>
        </div>
        
        {/* Separator */}
        <hr className="my-16 border-t border-gray-300" />
        
        {/* Product Specifications */}
        <div className="mb-16">
          <ProductSpecs />
        </div>
        
        <hr className="my-16 border-t border-gray-300" />
        
        {/* Customer Reviews */}
        <div className="mb-16">
          <CustomerReviews />
        </div>
        
        <hr className="my-16 border-t border-gray-300" />
        
        {/* Recommended Products */}
        <div className="mb-16">
          <RecommendedProducts />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;