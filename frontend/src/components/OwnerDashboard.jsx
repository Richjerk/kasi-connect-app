import { useEffect, useState, useCallback } from "react";
import axios from "axios";

function OwnerDashboard({ businessId }) {
  const [orders, setOrders] = useState([]);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/businesses/...`);
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  }, [businessId]);

  useEffect(() => {
    if (businessId) {
      fetchOrders();
    }
  }, [businessId, fetchOrders]);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>🏪 Owner Dashboard</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <p>
              <strong>Order ID:</strong> {order._id}
            </p>
            <p>
              <strong>Status:</strong> {order.status}
            </p>
            <p>
              <strong>Total:</strong> R{order.totalPrice}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default OwnerDashboard;