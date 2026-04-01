import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL);

export default function DriverSimulator({ orderId }) {

  useEffect(() => {
    if (!orderId) return;

    let lat = -26.3;
    let lng = 27.8;

    const interval = setInterval(() => {
      lat += 0.0005;
      lng += 0.0005;

      socket.emit("driver-location", {
        orderId,
        lat,
        lng
      });

    }, 2000);

    return () => clearInterval(interval);

  }, [orderId]);

  return null;
}