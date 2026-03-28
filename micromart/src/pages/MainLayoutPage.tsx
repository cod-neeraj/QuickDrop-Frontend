import { Outlet } from "react-router-dom";
import Header from "../components/Search/Header";

const MainLayout: React.FC = () => {
  return (
    <>
      <Header />

      <main className="bg-background">
        <Outlet /> {/* Renders the child route content */}
      </main>

      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

            <div>
              <h3 className="font-bold text-foreground mb-4">
                ShopHub
              </h3>
              <p className="text-text-soft">
                Your one-stop destination for quality products at amazing prices.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-text-soft">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Shipping
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Categories
              </h4>
              <ul className="space-y-2 text-text-soft">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Electronics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Fashion
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Home & Garden
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Sports
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Support
              </h4>
              <ul className="space-y-2 text-text-soft">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Track Order
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-text-soft">
            <p>© 2024 ShopHub. All rights reserved.</p>
          </div>

        </div>
      </footer>
    </>
  );
};

export default MainLayout;
