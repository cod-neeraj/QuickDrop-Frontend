export const checkLogin = async (sellerPhoneNumber:string) => {
  try {
    const res = await fetch(`http://localhost:9090/user/seller/authcheck?sellerPhoneNumber=${sellerPhoneNumber}`, {
      method: "GET",
      credentials: "include", 
    });

    if (!res.ok) return false;

    return true; 
  } catch (err) {
    return null;
  }
};