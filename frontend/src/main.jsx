import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ✅ Import Leaflet CSS (required for map to display correctly)
import "leaflet/dist/leaflet.css";

// Optional: your global styles
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
