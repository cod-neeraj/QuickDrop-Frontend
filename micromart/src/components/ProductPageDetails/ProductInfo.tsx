import React, { useEffect, useState } from "react";
import { Star, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { cn } from "../../libs/utils";
import { toast } from "react-hot-toast";

/* -------------------- TYPES -------------------- */

interface PhotoGalleryProps {
  color: string;
  urls: string[];
}

interface ProductVariant {
  variant_id: string;
  attribute: string;
  price: number;
}

interface SellerDetails {
  sellerId: string;
  shopName: string;
  name: string;
  street: string;
  city: string;
  state: string;
}

interface Product {
  id: string;
  shopkeeperId: string;
  name: string;
  description: string;
  defaultImage: string;
  type: string;
  brand: string;
  productCategory: string;
  colors: PhotoGalleryProps[];
  attributes: ProductVariant[];
  sellerMiniDetails: SellerDetails;
}

interface ProductInfoProps {
  product: Product | null;
  selectedColor: string;
  onColorChange: (color: string, images: string[]) => void;
}

/* -------------------- COMPONENT -------------------- */

const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  selectedColor,
  onColorChange,
}) => {
  const navigate = useNavigate();

  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant | null>(null);
  const [loadingCart, setLoadingCart] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(false);

  useEffect(() => {
    if (product && product.attributes.length > 0) {
      setSelectedVariant(product.attributes[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="text-sm text-muted-foreground">
        Loading product details...
      </div>
    );
  }

  /* -------------------- ADD TO CART -------------------- */

  const handleAddToCart = async () => {
    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }

    const payload = {
      sellerId: product.sellerMiniDetails.sellerId,
      name: product.sellerMiniDetails.name,
      shopName: product.sellerMiniDetails.shopName,
      street: product.sellerMiniDetails.street,
      city: product.sellerMiniDetails.city,
      state: product.sellerMiniDetails.state,

      cartProductDetailsList: {
        productId: product.id,
        variantId: selectedVariant.variant_id,
        name: product.name,
        type: product.type,
        brand: product.brand,
        color: selectedColor,
        attribute: selectedVariant.attribute,
        price: selectedVariant.price,
        quantity: 1,
        defaultImage: product.defaultImage,
      },
    };

    try {
      setLoadingCart(true);
      await axios.put(
        "http://localhost:9090/customer/addToCart",
        payload,
        { withCredentials: true }
      );

      setAddedToCart(true);
      toast.success("Added to cart");
    } catch (err) {
      console.error("Add to cart failed:", err);
      toast.error("Failed to add to cart");
    } finally {
      setLoadingCart(false);
    }
  };

  /* -------------------- ADD TO WISHLIST -------------------- */

  const handleAddToWishlist = async () => {
    const payload = {
      productId: product.id,
      name: product.name,
      type: product.type,
      brand: product.brand,
      defaultImage: product.defaultImage,
    };

    try {
      setLoadingWishlist(true);

      await axios.post(
        "http://localhost:9090/customer/add-product-to-wishList",
        payload,
        { withCredentials: true }
      );

      setWishlisted(true);
      toast.success("Added to wishlist ❤️");
    } catch (err) {
      console.error("Wishlist failed:", err);
      toast.error("Failed to add to wishlist");
    } finally {
      setLoadingWishlist(false);
    }
  };

  /* -------------------- UI -------------------- */

  return (
    <div className="flex flex-col gap-6">

      {/* Category + Title */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-primary uppercase tracking-wide">
          {product.productCategory}
        </span>

        <h1 className="text-3xl font-semibold">{product.name}</h1>

        <p className="text-sm text-muted-foreground">
          {product.description}
        </p>
      </div>

      {/* Brand + Type */}
      <div className="flex gap-3 text-sm">
        <span className="px-2 py-1 rounded-md bg-muted">
          {product.brand}
        </span>
        <span className="px-2 py-1 rounded-md bg-muted">
          {product.type}
        </span>
      </div>

      {/* Ratings */}
      <div className="flex items-center gap-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < 4
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            )}
          />
        ))}
        <span className="text-sm text-muted-foreground">
          4.5 (128 reviews)
        </span>
      </div>

      {/* Colors */}
      <div>
        <p className="text-sm font-medium mb-2">Available Colors</p>
        <div className="flex gap-3">
          {product.colors.map((c) => (
            <button
              key={c.color}
              style={{ backgroundColor: c.color }}
              onClick={() => onColorChange(c.color, c.urls)}
              className={cn(
                "w-8 h-8 rounded-full border",
                selectedColor === c.color
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border"
              )}
            />
          ))}
        </div>
      </div>

      {/* Variants */}
      <div>
        <p className="text-sm font-medium mb-2">Select Variant</p>
        <div className="flex gap-3 flex-wrap">
          {product.attributes.map((v) => (
            <button
              key={v.variant_id}
              onClick={() => setSelectedVariant(v)}
              className={cn(
                "px-4 py-2 rounded-md border",
                selectedVariant?.variant_id === v.variant_id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border"
              )}
            >
              {v.attribute}
            </button>
          ))}
        </div>

        {selectedVariant && (
          <div className="mt-3 text-lg font-semibold">
            ₹ {selectedVariant.price.toFixed(2)}
          </div>
        )}
      </div>

      {/* Seller */}
      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="text-sm font-medium mb-1">Sold by</p>
        <p className="font-semibold">{product.sellerMiniDetails.shopName}</p>
        <p className="text-sm text-muted-foreground">
          {product.sellerMiniDetails.city},{" "}
          {product.sellerMiniDetails.state}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-2">
        <button
          onClick={handleAddToCart}
          disabled={loadingCart}
          className={cn(
            "flex-1 h-12 rounded-lg font-medium",
            addedToCart
              ? "bg-green-600 text-white"
              : "bg-primary text-primary-foreground hover:bg-primary/90",
            loadingCart && "opacity-60"
          )}
        >
          {loadingCart
            ? "Adding..."
            : addedToCart
            ? "Added ✓"
            : "Add to Cart"}
        </button>

        <button
          onClick={handleAddToWishlist}
          disabled={loadingWishlist}
          className={cn(
            "h-12 w-12 rounded-lg border flex items-center justify-center",
            wishlisted && "bg-red-50 border-red-400"
          )}
        >
          <Heart
            className={cn(
              "w-5 h-5",
              wishlisted ? "fill-red-500 text-red-500" : ""
            )}
          />
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;
