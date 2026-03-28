import { User, Heart, List, Settings } from "lucide-react";


const Index = () => {

  const features = [
    { icon: User, title: "Personal Info", description: "Manage your account details" },
    { icon: List, title: "Order History", description: "Track your purchases" },
    { icon: Heart, title: "Wishlist", description: "Save items for later" },
    { icon: Settings, title: "Settings", description: "Customize your experience" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0CD] via-white to-[#FADA7A]">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#3674B5] mb-6">
            Welcome to Your Dashboard
          </h1>
          <p className="text-xl text-[#578FCA] mb-8 max-w-2xl mx-auto">
            Manage your account, track orders, and personalize your shopping experience all in one place.
          </p>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="bg-[#578FCA] hover:bg-[#3674B5] text-white px-8 py-3 text-lg font-semibold rounded"
          >
            Access Dashboard
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-lg text-center p-6 shadow-sm hover:shadow-lg transition-shadow duration-200"
            >
              <div className="bg-[#3674B5] text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <feature.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-[#3674B5] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-6 text-lg">
            Experience a personalized dashboard designed just for you.
          </p>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="bg-[#FADA7A] text-[#3674B5] hover:bg-[#F5F0CD] font-semibold px-8 py-3 rounded"
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
