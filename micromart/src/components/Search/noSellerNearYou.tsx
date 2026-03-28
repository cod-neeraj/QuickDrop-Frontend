import noSellerImage from "../../assets/noselle.png";

interface EmptyStateNoSellerProps {
  className?: string;
}

const EmptyStateNoSeller = ({ className = "" }: EmptyStateNoSellerProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center ${className}`}>
      <img
        src={noSellerImage}
        alt="No sellers in your area"
        className="w-48 h-48 md:w-64 md:h-64 object-contain mb-6"
      />
      <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
        No Sellers in Your Area
      </h3>
      <p className="text-muted-foreground max-w-sm">
        We couldn't find any registered sellers near you yet. Check back soon as new sellers join our marketplace!
      </p>
    </div>
  );
};

export default EmptyStateNoSeller;