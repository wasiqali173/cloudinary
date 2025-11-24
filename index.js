import express from "express";
import dotenv from "dotenv";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api", uploadRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Server Running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
