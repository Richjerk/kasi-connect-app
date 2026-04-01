const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Driver = require("../models/Driver");
const MenuItem = require("../models/MenuItem");

// ---------- Helper: Haversine distance ----------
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

  // ---------------- CREATE ORDER + AUTO-ASSIGN DRIVER ----------------
  router.post("/", async (req, res) => {
    try {
      const { businessId, items, customerLocation, customerPhone } = req.body;

      if (!businessId || !items || !customerLocation || !customerPhone) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      let total = 0;
      const detailedItems = [];

      for (const item of items) {
        const menuItem = await MenuItem.findById(item.menuItem);
        if (!menuItem) {
          return res.status(404).json({ error: "Menu item not found" });
        }

        const lineTotal = menuItem.price * item.quantity;
        total += lineTotal;

        detailedItems.push({
          menuItem: menuItem._id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: item.quantity
        });
      }

      // Save order as pending first
      const order = new Order({
        business: businessId,
        items: detailedItems,
        totalPrice: total,
        customerLocation,
        customerPhone,
        status: "pending"
      });

      await order.save();

      // -------- AUTO-ASSIGN NEAREST DRIVER --------
      const nearestDriver = await Driver.findOne({
        available: true,
        location: {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [customerLocation.lng, customerLocation.lat]
            },
            $maxDistance: 10000 // 10km radius
          }
        }
      });

      let eta = null;

      if (nearestDriver) {
        order.driver = nearestDriver._id;
        order.status = "assigned";

        nearestDriver.available = false;
        nearestDriver.activeOrder = order._id;

        await order.save();
        await nearestDriver.save();

        // -------- CALCULATE ETA --------
        eta = Math.ceil(
          (haversineDistance(
            { lat: customerLocation.lat, lng: customerLocation.lng },
            { lat: nearestDriver.location.coordinates[1], lng: nearestDriver.location.coordinates[0] }
          ) / AVERAGE_SPEED) * 60
        );

        // -------- EMIT LIVE SOCKET EVENT --------
        io.emit(`order-${order._id}`, {
          orderId: order._id,
          driverId: nearestDriver._id,
          driverPhone: nearestDriver.phone,
          location: nearestDriver.location,
          eta
        });
      }

      res.json({ order, eta });

    } catch (err) {
      console.error("Order creation error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // ---------------- MANUAL DRIVER ASSIGN ----------------
  router.post("/:orderId/assign", async (req, res) => {
    try {
      const { driverId } = req.body;
      const order = await Order.findById(req.params.orderId);
      const driver = await Driver.findById(driverId);

      if (!order || !driver) {
        return res.status(404).json({ error: "Order or driver not found" });
      }

      order.driver = driver._id;
      order.status = "assigned";
      driver.available = false;
      driver.activeOrder = order._id;

      await order.save();
      await driver.save();

      io.emit(`order-${order._id}`, {
        orderId: order._id,
        driverId: driver._id,
        driverPhone: driver.phone
      });

      res.json({ order, driver });
    } catch (err) {
      console.error("Manual assign error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  return router;
};