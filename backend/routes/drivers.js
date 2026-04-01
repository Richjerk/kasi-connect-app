const express = require("express");
const router = express.Router();
const Driver = require("../models/Driver");
const Order = require("../models/Order");

// ---------- Haversine helper ----------
const haversineDistance = (coords1, coords2) => {
  const toRad = (x) => (x * Math.PI) / 180;
  const lat1 = coords1.lat;
  const lon1 = coords1.lng;
  const lat2 = coords2.lat;
  const lon2 = coords2.lng;

  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // distance in km
};

const AVERAGE_SPEED = 30; // km/h

module.exports = (io) => {
  // Update driver location
  router.post("/:driverId/location", async (req, res) => {
    try {
      const { lat, lng } = req.body;
      const driver = await Driver.findByIdAndUpdate(
        req.params.driverId,
        { location: { type: "Point", coordinates: [lng, lat] } },
        { new: true }
      );

      if (!driver) {
        return res.status(404).json({ error: "Driver not found" });
      }

      // -------- LIVE ETA RECALCULATION --------
      if (driver.activeOrder) {
        const order = await Order.findById(driver.activeOrder);

        if (order && order.customerLocation) {
          const distance = haversineDistance(
            { lat, lng },
            {
              lat: order.customerLocation.lat,
              lng: order.customerLocation.lng
            }
          );

          const eta = Math.ceil((distance / AVERAGE_SPEED) * 60); // minutes

          // Emit ETA update to frontend
          io.emit(`order-${order._id}-eta`, { eta });

          console.log(`Live ETA for order ${order._id}: ${eta} min`);
        }
      }

      res.json(driver);
    } catch (err) {
      console.error("Driver location update error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  return router;
};