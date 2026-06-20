import express from "express";
import dotenv from "dotenv"; // Import dotenv to load environment variables from .env file
import cors from "cors"; // Import cors to enable Cross-Origin Resource Sharing
import path from "path";

import rateLimiter from "./middleware/rateLimiter.js";
import noteRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express(); // Initialize Express app
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve(); // Get the current directory path

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173", // Allow requests from this origin (your React app)
    }),
  );
}

app.use(express.json()); // Middleware to parse JSON bodies in requests
app.use(rateLimiter);
// app.use((req, res, next) => {
//   console.log("We just got a niew request!");
//   next();
// });

app.use("/api/notes", noteRoutes); // Use the notes routes for any requests to /api/notes

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

connectDB().then(() => {
  // Connect to the database
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
});
