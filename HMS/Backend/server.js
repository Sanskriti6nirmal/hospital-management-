import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { PORT, mongoDBUrl } from "./config.js";
import patientRoutes from "./api/routes/PatientRoute.js";
import contactRoutes from "./api/routes/contactRoutes.js"; // ✅ CORRECT path
import appointmentRoutes from "./api/routes/AppointmentRoute.js";

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.status(200).send("✅ Hello from CareNest Backend!");
});

// ✅ Routes
app.use("/api/patients", patientRoutes);
app.use("/api/contacts", contactRoutes); // ✅ Now valid!
app.use("/api/appointments", appointmentRoutes);

// ✅ MongoDB connection
mongoose
  .connect(mongoDBUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
  });

export default app;
