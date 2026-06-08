import express from "express";
import dotenv from "dotenv"; // Import dotenv to load environment variables from .env file
import cors from "cors"; // Import cors to enable Cross-Origin Resource Sharing

import rateLimiter from "./middleware/rateLimiter.js";
import noteRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express(); // Initialize Express app
const PORT = process.env.PORT || 5001;

app.use(
  cors({
    origin: "http://localhost:5173", // Allow requests from this origin (your React app)
  }),
);
app.use(express.json()); // Middleware to parse JSON bodies in requests
app.use(rateLimiter);
// app.use((req, res, next) => {
//   console.log("We just got a niew request!");
//   next();
// });

app.use("/api/notes", noteRoutes); // Use the notes routes for any requests to /api/notes

connectDB().then(() => {
  // Connect to the database
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
});
