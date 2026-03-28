import { Star, MapPin, Clock, Heart } from "lucide-react";

export interface BestSeller {
  sellerId: string;
  name: string;
  shopName: string;
  street: string;
  city: string;
  imageUrls: string[];
}

interface BestSellerCardProps {
  seller: BestSeller;
}

const BestSellerCard = ({ seller }: BestSellerCardProps) => {
  const { name, shopName, thumbnailImage,street, citys } = seller;
  const imageUrl = imageUrls?.[0] || "/placeholder.jpg";

  return (
    <div className="group overflow-hidden border border-gray-200 rounded-lg bg-[#F5F0CD] hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-56">
        <img
          src={imageUrl}
          alt={shopName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button className="absolute top-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Info Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <h3 className="text-[#3674B5] font-semibold text-lg mb-1 line-clamp-1">{shopName}</h3>
        <p className="text-gray-700 text-sm mb-1">Owner: {name}</p>

        <div className="flex items-center text-sm text-gray-600 gap-1 mb-2">
          <MapPin className="w-4 h-4 text-[#3674B5]" />
          <span className="line-clamp-1">
            {street}, {city}, {state}, {zipCode}, {country}
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-600 gap-1 mb-3">
          <Clock className="w-4 h-4 text-[#3674B5]" />
          <span>{timings}</span>
        </div>

        {/* Rating placeholder */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < 4 ? "text-[#FADA7A] fill-[#FADA7A]" : "text-gray-300"}`}
            />
          ))}
          <span className="text-sm text-gray-700 ml-1">(4.0)</span>
        </div>
      </div>
    </div>
  );
};

export default BestSellerCard;
