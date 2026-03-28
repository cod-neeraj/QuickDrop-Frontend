import noProductsImage from "../../assets/noProduct.png";

interface EmptyStateNoProductsProps {
  className?: string;
}

const EmptyStateNoProducts = ({ className = "" }: EmptyStateNoProductsProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center ${className}`}>
      <img
        src={noProductsImage}
        alt="No products in your area"
        className="w-48 h-48 md:w-64 md:h-64 object-contain mb-6"
      />
      <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
        No Products Available
      </h3>
      <p className="text-muted-foreground max-w-sm">
        There are no products listed in your area right now. Explore other locations or check back later!
      </p>
    </div>
  );
};

export default EmptyStateNoProducts;