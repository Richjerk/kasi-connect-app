require("dotenv").config();
const mongoose = require("mongoose");
const Business = require("./models/Business");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await Business.deleteMany();

  const businesses = [
    {
      name: "Mama Dlamini Spaza",
      type: "spaza",
      address: "Ext 3, Orange Farm",
      phone: "0712345678",
      ownerName: "Mama Dlamini",
      location: { lat: -26.304, lng: 27.866 },
      verified: true
    },
    {
      name: "Kota King",
      type: "kota",
      address: "Ext 2 Taxi Rank",
      phone: "0723456789",
      ownerName: "Thabo",
      location: { lat: -26.305, lng: 27.865 },
      verified: true
    },
    {
      name: "Siyabonga Butchery",
      type: "butchery",
      address: "Main Road",
      phone: "0734567890",
      ownerName: "Siyabonga",
      location: { lat: -26.306, lng: 27.867 },
      verified: true
    },
    {
      name: "Zola Fast Foods",
      type: "restaurant",
      address: "Ext 4",
      phone: "0745678901",
      ownerName: "Zola",
      location: { lat: -26.307, lng: 27.868 },
      verified: true
    }
  ];

  await Business.insertMany(businesses);

  console.log("✅ Township businesses seeded");
  process.exit();
}

seed();