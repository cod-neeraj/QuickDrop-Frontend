import { useEffect, useState, type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { checkLogin } from "./checkLogin"; // your async login check

export const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const location = useLocation();

  useEffect(() => {
    const verify = async () => {
      const result = await checkLogin();
      setIsLoggedIn(result);
    };
    verify();
  }, []);

  if (isLoggedIn === null) {
    return <div>Loading...</div>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}