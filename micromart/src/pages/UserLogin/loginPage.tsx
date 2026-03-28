import React from 'react';
import AuthTabs from '../../components/UserLogin/authTabs';
import { BarChart3, Package, DollarSign, Users } from 'lucide-react';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-ecommerce-cream/20 to-white flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Branding & Features */}
          <div className="space-y-8 lg:pr-12">
            <div>
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="bg-ecommerce-primary p-3 rounded-xl shadow-md">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-ecommerce-primary ml-3">
                  Welcome to Micromart
                </h1>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
                One Platform for <span className="text-ecommerce-primary">Customers</span> &{" "}
                <span className="text-ecommerce-primary">Sellers</span>
              </h2>
              <p className="text-lg text-gray-600 mt-4 leading-relaxed">
                Whether you’re shopping for essentials or managing your business,
                Micromart provides powerful tools and a seamless experience for
                everyone.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {[
                {
                  icon: <Package className="h-6 w-6 text-ecommerce-secondary" />,
                  title: "Easy Shopping",
                  desc: "Browse, order, and track deliveries effortlessly.",
                  bg: "bg-ecommerce-secondary/10",
                },
                {
                  icon: <DollarSign className="h-6 w-6 text-ecommerce-primary" />,
                  title: "Revenue Insights",
                  desc: "Analytics to grow sales & maximize profits.",
                  bg: "bg-ecommerce-gold/20",
                },
                {
                  icon: <Users className="h-6 w-6 text-ecommerce-secondary" />,
                  title: "Personalized Experience",
                  desc: "Save preferences for faster, tailored shopping.",
                  bg: "bg-ecommerce-secondary/10",
                },
                {
                  icon: <BarChart3 className="h-6 w-6 text-ecommerce-primary" />,
                  title: "Sales Dashboard",
                  desc: "Monitor orders, revenue & performance in one place.",
                  bg: "bg-ecommerce-gold/20",
                },
              ].map((f, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-ecommerce-cream shadow-sm hover:shadow-md transition-all"
                >
                  <div className={`${f.bg} p-3 rounded-lg w-fit mb-4`}>{f.icon}</div>
                  <h3 className="font-semibold text-ecommerce-primary mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="flex justify-center lg:justify-start gap-10 pt-6">
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "10K+", label: "Active Sellers" },
                { value: "24/7", label: "Support" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold text-ecommerce-primary">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Authentication */}
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-ecommerce-cream/50 p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-ecommerce-primary mb-2">
                    Login / Sign Up
                  </h3>
                  <p className="text-gray-600">
                    Customers can shop & track orders. Sellers can manage their store.
                  </p>
                </div>
                <AuthTabs />
              </div>
              <p className="text-center mt-6 text-sm text-gray-500">
                Empowering both shoppers and merchants every day
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
