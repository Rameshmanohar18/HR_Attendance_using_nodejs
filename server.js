import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";

dotenv.config();

connectDB();

const app = express();


// Middleware
app.use(express.json());
app.use(cors());


// Routes
app.use("/api/attendance", attendanceRoutes);


// Default Route
app.get("/", (req, res) => {
  res.send("Employee Attendance API Running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
