
import React from 'react';
import AuthTabs from '../components/authTabs';
import { ShoppingBag, Shield, Truck, CreditCard } from 'lucide-react';

const Index1 = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-ecommerce-cream/20 to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Side - Branding & Features */}
          <div className="space-y-8 lg:pr-8">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="bg-ecommerce-primary p-3 rounded-xl">
                  <ShoppingBag className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-ecommerce-primary ml-3">
                  Commerce Portal
                </h1>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Your Business,
                <span className="text-ecommerce-primary"> Simplified</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Access your professional e-commerce dashboard with enterprise-grade security 
                and powerful business tools designed for modern commerce.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-ecommerce-cream shadow-sm hover:shadow-md transition-all duration-200">
                <div className="bg-ecommerce-secondary/10 p-3 rounded-lg w-fit mb-4">
                  <Shield className="h-6 w-6 text-ecommerce-secondary" />
                </div>
                <h3 className="font-semibold text-ecommerce-primary mb-2">Secure Access</h3>
                <p className="text-sm text-gray-600">Enterprise-grade security with multi-factor authentication</p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-ecommerce-cream shadow-sm hover:shadow-md transition-all duration-200">
                <div className="bg-ecommerce-gold/20 p-3 rounded-lg w-fit mb-4">
                  <Truck className="h-6 w-6 text-ecommerce-primary" />
                </div>
                <h3 className="font-semibold text-ecommerce-primary mb-2">Fast Delivery</h3>
                <p className="text-sm text-gray-600">Real-time tracking and automated logistics management</p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-ecommerce-cream shadow-sm hover:shadow-md transition-all duration-200">
                <div className="bg-ecommerce-secondary/10 p-3 rounded-lg w-fit mb-4">
                  <CreditCard className="h-6 w-6 text-ecommerce-secondary" />
                </div>
                <h3 className="font-semibold text-ecommerce-primary mb-2">Smart Payments</h3>
                <p className="text-sm text-gray-600">Multiple payment gateways with fraud protection</p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-ecommerce-cream shadow-sm hover:shadow-md transition-all duration-200">
                <div className="bg-ecommerce-gold/20 p-3 rounded-lg w-fit mb-4">
                  <ShoppingBag className="h-6 w-6 text-ecommerce-primary" />
                </div>
                <h3 className="font-semibold text-ecommerce-primary mb-2">Easy Management</h3>
                <p className="text-sm text-gray-600">Intuitive dashboard for inventory and order management</p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-ecommerce-primary">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-ecommerce-primary">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-ecommerce-primary">256-bit</div>
                <div className="text-sm text-gray-600">SSL Encryption</div>
              </div>
            </div>
          </div>

          {/* Right Side - Authentication Form */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-ecommerce-cream/50 p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-ecommerce-primary mb-2">
                    Welcome Back
                  </h3>
                  <p className="text-gray-600">
                    Sign in to access your commerce portal
                  </p>
                </div>
                <AuthTabs />
              </div>
              
              {/* Footer */}
              <div className="text-center mt-6 text-sm text-gray-500">
                Protected by enterprise-grade security
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index1;
