import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL);

export default function DriverTracker({ orderId }) {
  const [eta, setEta] = useState(null);

  useEffect(() => {
    // Listen for ETA updates
    socket.on(`order-${orderId}-eta`, (data) => {
      setEta(data.eta);
    });

    return () => {
      socket.off(`order-${orderId}-eta`);
    };
  }, [orderId]);

  return (
    <div>
      {eta !== null ? (
        <p>⏱ ETA to customer: {eta} min</p>
      ) : (
        <p>Calculating ETA...</p>
      )}
    </div>
  );
}