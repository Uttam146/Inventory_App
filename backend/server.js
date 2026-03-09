require("dotenv").config({ path: "./backend/.env" });

const express = require("express");
const connectDB = require("./db");
const orderRoutes = require("./routes/orderRoute");

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api", orderRoutes);

// connect database
connectDB();

// test route
app.get("/", (req, res) => {
  res.send("Inventory API running");
});

// start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
