const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const uri = process.env.MONGO_URI; // Meka .env file eke thiyena nama ekka samana wenna ona

mongoose
  .connect(uri)
  .then(() => console.log("MongoDB connected")) // Video eke thiyena message eka
  .catch((err) => console.log("Database connection error: ", err));

// Routes
const itemRoutes = require("./routes/items");
app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
