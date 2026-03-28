// RazorpayButton.tsx
import React from "react";
import axios from "axios";

declare global {
    interface Window {
        Razorpay: any;
    }
}

interface RazorPayOrderDetails {
    razorpayId: string;
    entity: string;
    amount: number;
    amount_paid: number;
    amount_due: number;
    currency: string;
    receipt: string;
    status: string;
    attempts: number;
}

const RazorpayButton: React.FC<{}> = ({ }) => {
    const handlePayment = async () => {
        try {
            const orderRequest = {
                street: "street no12",
                city: "patiala",
                state: "Punjab",
                country: "India",
                postalCode: "147111",
                amount: 45 * 100,
                longitude: 34.812,
                latitude: 23.805,
                productIdsSet: [
                    { productSizeId: 1, quantity: 1,shopkeeperId:"123e4567-e89b-12d3-a456-426614174000" },
                    { productSizeId: 2, quantity: 1,shopkeeperId:"123e4567-e89b-12d3-a456-426614174000" },
                    { productSizeId: 7, quantity: 1,shopkeeperId:"177cb33f-ff12-4bb3-ba5b-ffb83f7b712d" },
                    { productSizeId: 8, quantity: 1 ,shopkeeperId:"177cb33f-ff12-4bb3-ba5b-ffb83f7b712d"},
                    { productSizeId: 10, quantity: 1 ,shopkeeperId:"550e8400-e29b-41d4-a716-446655440000"},
                    { productSizeId: 11, quantity: 1 ,shopkeeperId:"550e8400-e29b-41d4-a716-446655440000"},
                ],
            };

            console.log("Creating order with request:", orderRequest);
            // 1️⃣ Call backend → get Razorpay order details
            const { data: razorOrder }: { data: RazorPayOrderDetails } = await axios.post(
                "http://localhost:9090/customer/placeOrder",
                orderRequest,
                { withCredentials: true }
            );

            console.log("✅ Razorpay order details:", razorOrder);

            // 2️⃣ Configure Razorpay checkout
            const options = {
                key: "rzp_test_RCgIisrOC2BWbt", // Replace with your Key ID
                amount: razorOrder.amount, // in paise
                currency: razorOrder.currency,
                name: "Micromart Store",
                description: "Payment for your order",
                order_id: razorOrder.razorpayId, // use razorpayId from backend
                prefill: {
                    name: "Neeraj Mittal",
                    email: "neeraj@example.com",
                    contact: "9876543210",
                },
                theme: { color: "#3399cc" },
                handler: async function (response: any) {
                    try {
                        console.log("✅ Payment response:", response);
                        // 3️⃣ Send payment response to backend for verification
                        const verifyRes = await axios.post(
                            "http://localhost:9091/order/verifyPayment",
                            response,
                        );
                        console.log("✅ Payment verification response:", verifyRes.data);

                        if (verifyRes.data.status === "success") {
                            alert("✅ Payment Successful!");
                        } else {
                            alert("❌ Payment verification failed!");
                        }
                    } catch (err) {
                        console.error(err);
                        alert("⚠️ Payment verification error!");
                    }
                },
            };

            // 4️⃣ Open Razorpay checkout
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error("Order creation failed:", error);
            alert("❌ Failed to create order. Try again.");
        }
    };
    

    return (
        <button
            onClick={handlePayment}
            style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
            Pay ₹{45}
        </button>
    );
};

export default RazorpayButton;
