import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Smartphone,
  Shirt,
  Book,
  Sparkles,
  Dumbbell,
  Home,
  Truck,
  Tag,
  ChevronDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../functions/product";

/* ---------- Types ---------- */

type CategoryIconMap = Record<string, React.ReactNode>;

const Header: React.FC = () => {
  const navigate = useNavigate();

  /* ---------- State ---------- */

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [categoriesList, setCategoriesList] = useState<string[]>([]);
  const [query, setQuery] = useState<string>("");
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isPinned, setIsPinned] = useState<boolean>(false);

  /* ---------- Refs ---------- */

  const categoriesRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const isCategoriesOpen: boolean = isHovered || isPinned;

  /* ---------- Category Icons ---------- */

  const categoryIconMap: CategoryIconMap = {
    electronics: <Smartphone className="w-4 h-4" />,
    fashion: <Shirt className="w-4 h-4" />,
    books: <Book className="w-4 h-4" />,
    beauty: <Sparkles className="w-4 h-4" />,
    sports: <Dumbbell className="w-4 h-4" />,
    "home & garden": <Home className="w-4 h-4" />,
    automotive: <Truck className="w-4 h-4" />,
  };

  const getCategoryIcon = (name: string): React.ReactNode =>
    categoryIconMap[name.toLowerCase()] ?? <Tag className="w-4 h-4" />;

  /* ---------- Effects ---------- */

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");

    const fetchCategories = async (): Promise<void> => {
      try {
        const list: unknown = await getCategories();
        if (Array.isArray(list)) {
          setCategoriesList(list as string[]);
        } else {
          throw new Error("Invalid category response");
        }
      } catch {
        setCategoriesList([
          "Electronics",
          "Fashion",
          "Home & Garden",
          "Sports",
          "Books",
          "Beauty",
          "Automotive",
        ]);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent): void => {
      const target = e.target as Node;

      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setIsHovered(false);
        setIsPinned(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------- Handlers ---------- */

  const handleSearch = (): void => {
    const trimmed = query.trim();
    if (!trimmed) return;

    navigate(`/search/${encodeURIComponent(trimmed)}`);
    setQuery("");
  };

  const handleCategoryClick = (category: string): void => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
    setIsHovered(false);
    setIsPinned(false);
  };

  /* ---------- Render ---------- */

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">

        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-inverse" />
          </div>
          <span className="text-xl font-semibold text-foreground tracking-tight">
            QuickCart
          </span>
        </div>

        {/* Categories */}
        <div
          className="relative hidden md:block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            ref={buttonRef}
            onClick={() => setIsPinned((prev) => !prev)}
            className="flex items-center gap-2 text-sm font-medium
                       text-foreground hover:text-primary transition-colors"
          >
            <Menu className="w-4 h-4" />
            Categories
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                isCategoriesOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            ref={categoriesRef}
            className={`absolute left-0 mt-2 w-64 rounded-xl
                        bg-card border border-border shadow-lg transition-all
                        ${
                          isCategoriesOpen
                            ? "opacity-100 visible"
                            : "opacity-0 invisible"
                        }`}
          >
            {categoriesList.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm
                           text-foreground
                           hover:bg-primary/10 transition-colors"
              >
                <span className="text-primary">
                  {getCategoryIcon(category)}
                </span>
                <span className="capitalize">{category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-soft" />
          <input
            type="text"
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQuery(e.target.value)
            }
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
              e.key === "Enter" && handleSearch()
            }
            placeholder="Search products, brands and categories"
            className="w-full pl-11 pr-4 py-2.5 text-sm rounded-full
                       bg-background border border-border
                       text-foreground
                       focus:outline-none
                       focus:ring-2 focus:ring-primary/20
                       focus:border-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto">

          <button
            onClick={() => navigate("/cart")}
            className="p-2 rounded-full
                       text-foreground
                       hover:bg-primary/10 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>

          {isLoggedIn ? (
            <button
              onClick={() => {
                const role = localStorage.getItem("role");

                if (role === "seller") {
                  navigate(`/shopkeeper-dashboard/${localStorage.getItem("phoneNumber")}`);
                } else {
                  navigate(`/dashboard/${localStorage.getItem("phoneNumber")}`);
                }
              }}
              className="p-2 rounded-full
                         text-foreground
                         hover:bg-primary/10 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-sm font-medium
                         text-inverse rounded-full
                         bg-primary hover:bg-secondary transition-colors"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
