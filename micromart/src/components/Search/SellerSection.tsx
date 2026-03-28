import BestSellerCard from "./SellerCard";
import type { BestSeller } from "./SellerCard";

interface SellerSectionProps {
  sellers: BestSeller[];
}

const SellerSection = ({ sellers }: SellerSectionProps) => {
  return (
    <section className="py-12 bg-[#F5F0CD]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#3674B5] mb-2">
            BEST SELLERS NEAR YOU
          </h2>
        </div>

        {sellers.length === 0 ? (
          <p className="text-center text-gray-600">No sellers found nearby.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sellers.map((seller) => (
              <BestSellerCard key={seller.sellerId} seller={seller} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SellerSection;
