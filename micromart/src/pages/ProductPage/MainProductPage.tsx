import React from "react";
import Header from "../../components/Search/Header";
import ProductPage from "../ProductPage";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section */}
      <Header />

      {/* Hero Section */}
      <main className="flex-1">
        <ProductPage />
      </main>
    </div>
  );
};

export default Home;
