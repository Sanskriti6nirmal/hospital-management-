// routes/patientRoutes.js

import express from "express";
import {
  registerPatient,
  loginPatient,
  getAllPatients,
  deletePatient,
} from "../controllers/PatientController.js";

const router = express.Router();

// ✅ Register a new patient
router.post("/register", registerPatient);

// ✅ Patient login
router.post("/login", loginPatient);

// ✅ Get all patients
router.get("/get-patients", getAllPatients);

// ✅ Delete a patient by ID or email
router.delete("/delete-patient", deletePatient); // ⏪ Use DELETE for deletion

export default router;
