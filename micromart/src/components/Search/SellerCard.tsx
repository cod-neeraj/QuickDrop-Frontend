import { Star, MapPin, Clock, Heart } from "lucide-react";

export interface BestSeller {
  sellerId: string;
  name: string;
  phoneNumber: string;
  thumbnailImage: string | null;
  shopName: string;
  timings: string;
  street: string;
  city: string;
  state: string;
}

interface BestSellerCardProps {
  seller: BestSeller;
}

const BestSellerCard = ({ seller }: BestSellerCardProps) => {
  const {
    name,
    shopName,
    thumbnailImage,
    street,
    city,
    state,
    timings,
  } = seller;

  const imageUrl = thumbnailImage || "/placeholder.jpg";

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col">
      
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={imageUrl}
          alt={shopName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow opacity-0 group-hover:opacity-100 transition">
          <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">

        {/* Shop Name */}
        <h3 className="text-gray-900 font-semibold text-lg line-clamp-1">
          {shopName}
        </h3>

        {/* Owner */}
        <p className="text-sm text-gray-500 mb-2">
          Owner: {name}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
          <MapPin className="w-4 h-4 text-[#3674B5]" />
          <span className="line-clamp-1">
            {street}, {city}, {state}
          </span>
        </div>

        {/* Timings */}
        <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
          <Clock className="w-4 h-4 text-[#3674B5]" />
          <span>{timings}</span>
        </div>

        {/* Rating (static for now) */}
        <div className="flex items-center gap-1 mt-auto">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < 4
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">4.0</span>
        </div>
      </div>
    </div>
  );
};

export default BestSellerCard;