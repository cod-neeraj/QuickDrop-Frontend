import React, { useState } from "react";
import { cn } from "../../libs/utils";

interface ProductGalleryProps {
  images: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square rounded-xl border border-dashed border-border/40 bg-muted flex items-center justify-center text-sm text-muted-foreground">
        No images available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Main Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden border border-border shadow-sm bg-white">
        <img
          src={images[selectedImage]}
          alt="Selected product view"
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => {
            const isActive = selectedImage === idx;

            return (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                aria-label={`Select product image ${idx + 1}`}
                className={cn(
                  "relative aspect-square rounded-lg overflow-hidden border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40",
                  isActive
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border hover:border-muted-foreground/40"
                )}
              >
                <img
                  src={img}
                  alt={`Product thumbnail ${idx + 1}`}
                  className={cn(
                    "w-full h-full object-cover transition-opacity",
                    isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                  )}
                />

                {/* Selected indicator */}
                {isActive && (
                  <div className="absolute inset-0 ring-2 ring-primary rounded-lg pointer-events-none" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
