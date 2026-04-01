import { useState, useEffect } from "react";
import axios from "axios";

import Chatbot from "./components/Chatbot";
import GetLocation from "./components/GetLocation";
import MapView from "./components/MapView";
import DriverTracker from "./components/DriverTracker";
import DriverSimulator from "./components/DriverSimulator";
import AIRecommendations from "./components/AIRecommendations";
import RegisterBusiness from "./components/RegisterBusiness";
import MenuView from "./components/MenuView";
import Cart from "./components/Cart";
import OwnerDashboard from "./components/OwnerDashboard";
import DriverApp from "./components/DriverApp";

<DriverApp />

function App() {
  const [location, setLocation] = useState(null);
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [selectedBusinessData, setSelectedBusinessData] = useState(null);
  const [cart, setCart] = useState([]);

  const orderId = "123"; // demo tracking

  // ✅ Load businesses
  useEffect(() => {
   axios.get(`${import.meta.env.VITE_API_URL}/api/businesses`)
      .then((res) => {
        setBusinesses(res.data);

        if (res.data.length > 0) {
          setSelectedBusiness(res.data[0]._id);
          setSelectedBusinessData(res.data[0]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ Add to cart
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id);

      if (existing) {
        return prev.map((i) =>
          i._id === item._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ✅ Place order
  const placeOrder = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/orders`, data), {
        businessId: selectedBusiness,
        items: cart.map((c) => ({
          menuItem: c._id,
          name: c.name,
          price: c.price,
          quantity: c.quantity
        })),
        customerLocation: location,
      });

      alert("✅ Order placed!");
      setCart([]);

    } catch (err) {
      console.error(err);
      alert("❌ Failed to place order");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kasi Connect</h1>

      {/* 📍 LOCATION */}
      <GetLocation setLocation={setLocation} />

      {location && (
        <>
          <p>📍 {location.lat}, {location.lng}</p>

          {/* 🧠 AI Suggestions */}
          <AIRecommendations location={location} />

          {/* 🗺️ MAP */}
          <MapView
            location={location}
            businesses={businesses}
            onSelectBusiness={(id) => {
              setSelectedBusiness(id);
              const found = businesses.find((b) => b._id === id);
              setSelectedBusinessData(found);
            }}
          />

          {/* 🏪 BUSINESS REGISTRATION */}
          <RegisterBusiness location={location} />
        </>
      )}

      {/* 🍔 MENU + CART */}
      {selectedBusiness && (
        <>
          <MenuView
            businessId={selectedBusiness}
            onAddToCart={addToCart}
          />

          <Cart
            cart={cart}
            placeOrder={placeOrder}
            businessPhone={selectedBusinessData?.phone}
          />
        </>
      )}

      {/* 📊 OWNER DASHBOARD */}
      {selectedBusiness && (
        <OwnerDashboard businessId={selectedBusiness} />
      )}

      {/* 🤖 CHATBOT */}
      <Chatbot />

      {/* 🛵 DRIVER TRACKING */}
      <DriverSimulator orderId={orderId} />
      <DriverTracker orderId={orderId} />
    </div>
  );
}

export default App;