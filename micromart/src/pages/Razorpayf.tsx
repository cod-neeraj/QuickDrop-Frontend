import React from "react";
import RazorpayButton from "./RazorPayButton";

function App() {
  return (
    <div style={{ margin: "50px" }}>
      <h2>Pay Using Razorpay</h2>
      <RazorpayButton amount={500} /> {/* Amount in INR */}
    </div>
  );
}

export default App;
