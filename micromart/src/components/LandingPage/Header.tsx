import { ShoppingCart, Menu, Search } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary">
              QuickCart
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">

            {/* Search Button */}
            <button
              className="hidden sm:flex items-center justify-center
                         w-10 h-10 rounded-md
                         text-foreground
                         hover:bg-primary/10 transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden flex items-center justify-center
                         w-10 h-10 rounded-md
                         text-foreground
                         hover:bg-primary/10 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">

              <a
                href="#"
                className="block px-3 py-2 rounded-md
                           text-foreground
                           hover:bg-primary/10 hover:text-primary transition-colors"
              >
                Categories
              </a>

              <a
                href="#"
                className="block px-3 py-2 rounded-md
                           text-foreground
                           hover:bg-primary/10 hover:text-primary transition-colors"
              >
                Products
              </a>

              <a
                href="#"
                className="block px-3 py-2 rounded-md
                           text-foreground
                           hover:bg-primary/10 hover:text-primary transition-colors"
              >
                About
              </a>

              <a
                href="#"
                className="block px-3 py-2 rounded-md
                           text-foreground
                           hover:bg-primary/10 hover:text-primary transition-colors"
              >
                Contact
              </a>

              <div className="pt-2">
                <button
                  className="w-full px-4 py-2 rounded-lg
                             bg-primary text-inverse text-sm font-medium
                             hover:bg-secondary transition-colors"
                >
                  Order Now
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
