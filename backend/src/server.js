import express from "express";
import noteRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";  // Import dotenv to load environment variables from .env file

dotenv.config();

const app = express(); // Initialize Express app
const PORT = process.env.PORT || 5001;   

connectDB();          // Connect to the database

app.use(express.json()); // Middleware to parse JSON bodies in requests
app.use("/api/notes", noteRoutes);  // Use the notes routes for any requests to /api/notes

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
