import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import { io } from "socket.io-client";

const socket = const socket = io(import.meta.env.VITE_SOCKET_URL);

export default function MapView({ location, businesses, activeOrders }) {
  // activeOrders = [{ orderId, lat, lng, eta, driverId }]
  const [orderETAs, setOrderETAs] = useState({});

  useEffect(() => {
    activeOrders?.forEach(order => {
      socket.on(`order-${order.orderId}-eta`, (data) => {
        setOrderETAs(prev => ({ ...prev, [order.orderId]: data.eta }));
      });
    });

    return () => {
      activeOrders?.forEach(order => {
        socket.off(`order-${order.orderId}-eta`);
      });
    };
  }, [activeOrders]);

  // Helper: progress % based on ETA (assuming original ETA stored in order.originalEta)
  const getProgress = (order) => {
    const currentETA = orderETAs[order.orderId];
    if (!currentETA || !order.originalEta) return 0;
    let progress = ((order.originalEta - currentETA) / order.originalEta) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  return (
    <MapContainer
      center={[location.lat, location.lng]}
      zoom={15}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Customer location */}
      <Marker position={[location.lat, location.lng]}>
        <Popup>Your location</Popup>
      </Marker>

      {/* Businesses */}
      {businesses.map(b => (
        <Marker key={b._id} position={[b.location.lat, b.location.lng]}>
          <Popup>{b.name}</Popup>
        </Marker>
      ))}

      {/* Active Orders with ETA Progress */}
      {activeOrders.map(order => (
        <Marker
          key={order.orderId}
          position={[order.lat, order.lng]}
          icon={L.divIcon({
            className: "custom-marker",
            html: `
              <div style="text-align:center;">
                <div style="font-size:12px;font-weight:bold;">🚚</div>
                <div style="width:50px;height:6px;background:#eee;border-radius:3px;margin-top:2px;">
                  <div style="
                    width:${getProgress(order)}%;
                    height:100%;
                    background:#25D366;
                    border-radius:3px;
                    transition: width 0.5s;
                  "></div>
                </div>
                <div style="font-size:10px;">${orderETAs[order.orderId] ?? order.eta} min</div>
              </div>
            `
          })}
        />
      ))}
    </MapContainer>
  );
}