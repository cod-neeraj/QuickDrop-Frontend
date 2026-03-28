import { useEffect } from "react";
import Header from "../../components/LandingPage/Header";
import Hero from "../../components/LandingPage/Hero";
import Features from "../../components/LandingPage/Features";
import ProductShowcase from "../../components/LandingPage/ProductShowcase";
import CTA from "../../components/LandingPage/CTA";
import Footer from "../../components/LandingPage/Footer";
import "./landingpage.css";

const LandingPage = () => {
  useEffect(() => {
    const MAX_AGE = 30 * 60 * 1000; // 30 min
    const MIN_DISTANCE_CHANGE = 0.01; // ~1km

    const getStoredLocation = () => {
      try {
        const raw = localStorage.getItem("userLocation");
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (
          typeof parsed.latitude !== "number" ||
          typeof parsed.longitude !== "number" ||
          typeof parsed.timestamp !== "number"
        ) {
          return null;
        }

        return parsed;
      } catch {
        return null;
      }
    };

    const saveLocation = (latitude: number, longitude: number) => {
      localStorage.setItem(
        "userLocation",
        JSON.stringify({
          latitude,
          longitude,
          timestamp: Date.now(),
        })
      );
    };

    const isExpired = (timestamp: number) =>
      Date.now() - timestamp > MAX_AGE;

    const isSignificantlyDifferent = (
      oldLat: number,
      oldLon: number,
      newLat: number,
      newLon: number
    ) => {
      return (
        Math.abs(oldLat - newLat) > MIN_DISTANCE_CHANGE ||
        Math.abs(oldLon - newLon) > MIN_DISTANCE_CHANGE
      );
    };

    const existing = getStoredLocation();

    // 🚀 Always try to refresh in background
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;

          if (!existing) {
            saveLocation(latitude, longitude);
            return;
          }

          if (
            isExpired(existing.timestamp) ||
            isSignificantlyDifferent(
              existing.latitude,
              existing.longitude,
              latitude,
              longitude
            )
          ) {
            console.log("📍 Updating user location");
            saveLocation(latitude, longitude);
          } else {
            console.log("✅ Using cached location");
          }
        },
        (error) => {
          console.warn("⚠️ Location fetch failed:", error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Features />
      <ProductShowcase />
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;