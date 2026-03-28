import { useState } from "react";
import { cn } from "../../libs/utils";
import productHeroImage from "../../assets/download.jpg";

const ProductGallery = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  
  const images = [
    productHeroImage,
    productHeroImage, // In a real app, these would be different angles
    productHeroImage,
    productHeroImage,
  ];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square bg-product-cream rounded-xl overflow-hidden border border-border/50 shadow-[var(--shadow-product)]">
        <img
          src={images[selectedImage]}
          alt="Premium Wireless Headphones"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={cn(
              "aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300",
              selectedImage === index
                ? "border-primary shadow-[var(--shadow-glow)] scale-105"
                : "border-border/30 hover:border-secondary hover:scale-102"
            )}
          >
            <img
              src={image}
              alt={`Product view ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;