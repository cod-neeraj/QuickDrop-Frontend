import React, { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import Stomp from "stompjs";

interface Notification {
  orderId: string;
  shopkeeperLocation: string;
}

interface Props {
  deliveryBoyId: string;
}

export default function DeliveryNotifications({ deliveryBoyId }: Props) {
  const [messages, setMessages] = useState<Notification[]>([]);

  useEffect(() => {
    // 1. Connect WebSocket
    const socket = new SockJS("http://localhost:8080/ws"); // Your Spring Boot service
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
      console.log("✅ Connected to WebSocket");

      // 2. Subscribe to personal queue (Spring sends here)
      stompClient.subscribe("/topic/notifications", (msg) => {
        console.log("🔔 Notification received:", msg.body);
        const notification: Notification = JSON.parse(msg.body);
        console.log("📩 Received:", notification);

        // 3. Add message to state
        setMessages((prev) => [...prev, notification]);
      });
    });

    return () => {
      if (stompClient.connected) {
        stompClient.disconnect(() => {
          console.log("❌ Disconnected from WebSocket");
        });
      }
    };
  }, [deliveryBoyId]);

  return (
    <div>
      <h2>📢 Delivery Notifications</h2>
      <ul>
        {messages.map((msg, idx) => (
          <li key={idx}>
            Order: {msg.orderId} | Location: {msg.shopkeeperLocation}
          </li>
        ))}
      </ul>
    </div>
  );
}
