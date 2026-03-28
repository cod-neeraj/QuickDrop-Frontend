import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../src/components/AuthContext";

import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Onboarding from "./pages/OnBoarding";
import Dashboard from "./pages/DashBoard";
// import Orders from "./pages/Orders";
// import Earnings from "./pages/Earnings";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* <Route path="/orders" element={<Orders />} /> */}
          {/* <Route path="/earnings" element={<Earnings />} /> */}
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
