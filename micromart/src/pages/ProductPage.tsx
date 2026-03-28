import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductGallery from "../components/ProductPageDetails/ProductGallery";
import ProductInfo from "../components/ProductPageDetails/ProductInfo";
import ProductSpecs from "../components/ProductPageDetails/ProductSpace";
import CustomerReviews from "../components/ProductPageDetails/CustomerReview";
import RecommendedProducts from "../components/ProductPageDetails/RecommendedProducts";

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
  type: string;
  defaultImage: string;
  brand: string;
  productCategory: string;
  colors: PhotoGalleryProps[];
  attributes: ProductVariant[];
  sellerMiniDetails: SellerDetails;
}

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:9091/product/fetchProduct/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");

        const data = await res.json();
        console.log("Fetched Product:", data);

        // Set product data
        setProduct({
          id: data.id,
          shopkeeperId: data.shopkeeperId,
          name: data.name,
          description: data.description,
          type: data.type,
          defaultImage: data.defaultImage,
          brand: data.brand,
          productCategory: data.productCategory,
          colors: data.colors || [],
          attributes: data.productVariants || [],
          sellerMiniDetails: data.sellerMiniDetails,
        });

        // Default color setup
        if (data.colors && data.colors.length > 0) {
          const firstColor = data.colors[0];

          setSelectedColor(firstColor.color);
          setGalleryImages(firstColor.urls); // default images = color[0].urls
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-16">Loading...</div>;
  if (!product) return <div className="text-center py-16 text-red-500">Product not found</div>;

  return (
    <div className="bg-[var(--gradient-subtle)] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <ProductGallery images={galleryImages} />

          <ProductInfo
            product={product}
            selectedColor={selectedColor}
            onColorChange={(color, urls) => {
              setSelectedColor(color);
              setGalleryImages(urls); // update gallery when color changes
            }}
          />
        </div>

        <div className="border-t border-border/30 mb-16" />
        <ProductSpecs />

        <div className="border-t border-border/30 mb-16" />
        <CustomerReviews />

        <div className="border-t border-border/30 mb-16" />
        <RecommendedProducts />

      </div>
    </div>
  );
};

export default ProductPage;
