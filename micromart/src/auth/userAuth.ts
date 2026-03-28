import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);       
  const [loading, setLoading] = useState(true); 
  useEffect(() => {
 
    fetch("http://localhost:9090/user/getAccess", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthenticated");
        return res.json(); 
      })
      .then((data) => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false)); 
  }, []);

  return { user, loading };
}
