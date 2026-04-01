import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL);

export default function DriverApp() {
  const driverId = "demoDriver123"; // replace later with logged-in driver
  const [available, setAvailable] = useState(false);
  const [orders, setOrders] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [activeOrderData, setActiveOrderData] = useState(null);

  // ✅ Fetch available accepted orders
  const fetchOrders = () => {
    axios
      .get("http://localhost:5000/api/drivers/orders/available")
      .then((res) => setOrders(res.data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Go online/offline
  const toggleAvailability = async () => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/drivers/${driverId}/toggle`
      );
      setAvailable(res.data.available);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Accept delivery
  const acceptOrder = async (order) => {
    try {
      await axios.post(
        `http://localhost:5000/api/drivers/${driverId}/accept/${order._id}`
      );

      setActiveOrder(order._id);
      setActiveOrderData(order);

      fetchOrders();

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Mark delivered
  const completeOrder = async () => {
    try {
      await axios.post(
        `http://localhost:5000/api/drivers/${driverId}/complete`
      );

      setActiveOrder(null);
      setActiveOrderData(null);

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Live GPS socket updates
  useEffect(() => {
    if (!activeOrder) return;

    const interval = setInterval(() => {
      navigator.geolocation.getCurrentPosition((pos) => {
        socket.emit("driver-location", {
          orderId: activeOrder,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeOrder]);

  // ✅ Google Maps navigation
  const navigateToCustomer = () => {
    if (!activeOrderData?.customerLocation) {
      alert("Customer location unavailable");
      return;
    }

    const { lat, lng } = activeOrderData.customerLocation;

    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;

    window.open(mapsUrl, "_blank");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛵 Driver App</h2>

      <button onClick={toggleAvailability}>
        {available ? "Go Offline" : "Go Online"}
      </button>

      <h3>📦 Available Orders</h3>

      {orders.length === 0 && <p>No deliveries available</p>}

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <p>Order ID: {order._id}</p>
          <p>Total: R{order.totalPrice}</p>

          <button onClick={() => acceptOrder(order)}>
            Accept Delivery
          </button>
        </div>
      ))}

      {/* 🚚 ACTIVE DELIVERY */}
      {activeOrder && (
        <div
          style={{
            marginTop: "20px",
            border: "2px solid green",
            padding: "15px"
          }}
        >
          <h3>🚚 Active Delivery</h3>
          <p>Order ID: {activeOrder}</p>

          <button
            onClick={navigateToCustomer}
            style={{
              background: "#4285F4",
              color: "white",
              border: "none",
              padding: "10px",
              marginRight: "10px",
              cursor: "pointer"
            }}
          >
            📍 Navigate with Google Maps
          </button>

          <button
            onClick={completeOrder}
            style={{
              background: "green",
              color: "white",
              border: "none",
              padding: "10px",
              cursor: "pointer"
            }}
          >
            ✅ Mark Delivered
          </button>
        </div>
      )}
    </div>
  );
}