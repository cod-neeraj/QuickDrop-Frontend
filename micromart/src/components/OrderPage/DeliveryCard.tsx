import { User, Phone, MapPin, Clock } from "lucide-react";

interface DeliveryCardProps {
  name: string;
  phone: string;
  status: "assigned" | "picked_up" | "in_transit" | "nearby";
  estimatedTime?: string;
  currentLocation?: string;
}

export const DeliveryCard = ({ name, phone, status, estimatedTime, currentLocation }: DeliveryCardProps) => {
  const getStatusText = () => {
    switch (status) {
      case "assigned":
        return "Assigned";
      case "picked_up":
        return "Picked Up";
      case "in_transit":
        return "In Transit";
      case "nearby":
        return "Nearby";
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case "assigned":
        return "text-gray-600";
      case "picked_up":
        return "text-yellow-600";
      case "in_transit":
        return "text-blue-600";
      case "nearby":
        return "text-green-600";
    }
  };

  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold">{name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <Phone className="w-3 h-3" />
              {phone}
            </div>
          </div>
        </div>
        <span className={getStatusClass()}>{getStatusText()}</span>
      </div>

      {currentLocation && (
        <div className="flex items-start gap-2 text-sm text-gray-500 pl-16 mt-2">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{currentLocation}</span>
        </div>
      )}

      {estimatedTime && (
        <div className="flex items-center gap-2 text-sm bg-gray-100 text-gray-700 p-3 rounded-lg ml-16 mt-2">
          <Clock className="w-4 h-4" />
          <span className="font-medium">Estimated delivery: {estimatedTime}</span>
        </div>
      )}
    </div>
  );
};
