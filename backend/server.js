require("dotenv").config();

const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// ✅ SOCKET.IO
const io = new Server(server, {
  cors: { origin: "*" }
});

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// ✅ ROUTES
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Kasi Connect backend is live 🚀",
    status: "healthy",
    api: {
      businesses: "/api/businesses",
      orders: "/api/orders",
      drivers: "/api/drivers"
    }
  });
});
const orderRoutes = require("./routes/orders")(io);
const driverRoutes = require("./routes/drivers");

app.use("/api/orders", orderRoutes);
app.use("/api/drivers", driverRoutes);

// ✅ SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("Driver/User connected:", socket.id);

  socket.on("driver-location", (data) => {
    io.emit(`driver-${data.orderId}`, data);
  });
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});