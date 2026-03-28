import emptyStateIllustration from "../../assets/no-productFound.png";

const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Illustration */}
      <div className="mb-6">
        <img
          src={emptyStateIllustration}
          alt="No products"
          className="w-full max-w-sm mx-auto"
        />
      </div>

      {/* Message */}
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2 text-center">
        Oops! No Products Found
      </h1>
      <p className="text-gray-600 text-center max-w-md">
        We couldn't find any products matching your search in this area.
      </p>
    </div>
  );
};

export default EmptyState;
