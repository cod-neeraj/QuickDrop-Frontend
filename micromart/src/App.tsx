import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import PersonalInfo from "./pages/shopkeeperDashBoard/PersonalInfo";
import Addresses from "./pages/UserDashBoard/addresses";
import Orders from "./pages/UserDashBoard/orders";
import Wishlist from "./pages/UserDashBoard/wishlist";
import ShopInfo from "./pages/shopkeeperDashBoard/ShopInfo";
import Products from "./pages/shopkeeperDashBoard/Products";
import Settings from "./pages/settings";
import LoginPage from "./pages/UserLogin/loginPage";
import PersonalInfoUser from "./pages/UserDashBoard/personalInfo";
// import ShopkeeperLogin from "./pages/ShopkeeperLogin/ShopkeeperLogin";
// import ImageUpload from "./pages/shopkeeperDashBoard/imageUpload";
// import SearchBar from "./pages/searchBar";
import LandingPage from "./pages/LandingPage/LandingPage"; //landing page main
import Main from "./pages/Main/Main";
// import { RequireAuth } from "./auth/requireAuth";
// import Index from "./pages/ProductFilterPage/Filter";
import AddProductPage from "./pages/shopkeeperDashBoard/ProductAddPage";
import DashboardLayout from "./pages/shopkeeperDashBoard/MainPage";
import DashboardLayoutUser from "./pages/UserDashBoard/MainPage";
// import ProductPage from "./pages/ProductPagr/ProductPage";
import OrderButton from "./pages/RazorPayButton";
import DeliveryNotifications from "./pages/notification";
import ProductPage from "./pages/ProductPage";
import SaleForm from "./pages/shopkeeperDashBoard/SalesForm";
import Home from "./pages/ProductPage/MainProductPage";
import PaymentPage from "./pages/paymentPage";
import MainLayout from "./pages/MainLayoutPage";
import HeroSlider from "./components/Search/HeroSlider";
import Index from "./pages/ProductFilterPage/Filter";
import OrderPage from "./pages/UserDashBoard/OrderPage";
import CartPage from "./pages/CartPage";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <>
        {/* ✅ Add Toaster here */}
        <Toaster position="top-right" reverseOrder={false} />

        <Routes>
          
          <Route
            element={<MainLayout />}
          >
            <Route path="/search" element={<HeroSlider />} />
            <Route path="/search/:query" element={<Index />} />
            <Route path="/cart" element={<CartPage/>} />
            <Route path="/order" element={<PaymentPage />} />

            <Route path="/orderDetails/:orderId" element={<OrderPage />} />
            {/* <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} /> */}

          </Route>

          <Route path="/" element={<LandingPage />} />  // main landing page
          <Route path="/login" element={<LoginPage />} />  // login and sign up page
          <Route path="/search" element={<Main />} />  // search page user land after login
          <Route path="/product/:id" element={<Home />} />  // product details page
        
          // product details page



          <Route
            path="/123"
            element={<DeliveryNotifications deliveryBoyId="aa" />}
          />
          <Route
            path="/search"
            element={<Main />} />

          <Route path="/login" element={<LoginPage />} />  // login and sign up page
          {/* <Route path="/shopkeeper-login" element={<ShopkeeperLogin />} /> */}
          <Route path="/dashboard/:phoneNumber" element={<DashboardLayoutUser />}>
          <Route path="personal-info" element={<PersonalInfoUser />} />
          <Route path="address" element={<Addresses />} />
           <Route path="orders" element={<Orders />} />
           <Route path="wishlist" element={<Wishlist />} />
           <Route path="orders/:orderId" element={<OrderPage />} />

          </Route>

          <Route path="/shopkeeper-dashboard/:sellerPhoneNumber/*" element={<DashboardLayout />}>

            <Route path="personal-info" element={<PersonalInfo />} />
            <Route path="shop" element={<ShopInfo />} />

            <Route path="products" element={<Products />} >

            <Route path="add" element={<AddProductPage/>}/>

            </Route>

            <Route path="sales" element={<SaleForm />} />
            <Route path="orders" element={<Orders />} />
            
            <Route path="analytics" element={<Wishlist />} />
            <Route path="settings" element={<Settings />} />
            <Route path="products/add" element={<AddProductPage />} />

          </Route>


           <Route path="/shopkeeper-dashboard/:sellerPhoneNumber/products/add" element={<AddProductPage />}/>




        </Routes>

      </>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
