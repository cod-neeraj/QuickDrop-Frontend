import React, { useState } from 'react';
import LoginForm from './loginForm';
import SignUpForm from './signupForm';

const AuthTabs = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div>
      {/* Toggle Tabs */}
      <div className="grid grid-cols-2 rounded-lg overflow-hidden border border-ecommerce-cream/50 mb-6">
        {["login", "signup"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 font-medium transition-colors ${
              activeTab === tab
                ? "bg-ecommerce-primary text-white"
                : "bg-white text-gray-700 hover:bg-ecommerce-cream/40"
            }`}
          >
            {tab === "login" ? "Sign In" : "Sign Up"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="animate-fade-in">
        {activeTab === "login" ? <LoginForm /> : <SignUpForm />}
      </div>
    </div>
  );
};

export default AuthTabs;
