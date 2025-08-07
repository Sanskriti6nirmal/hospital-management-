// controllers/patientController.js

import Patient from "../models/Patient.js"; // ✅ use default export
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

// ✅ Register a new patient
export const registerPatient = async (req, res) => {
  try {
    console.log("Request received:", req.body);

    const { name, email, gender, role, mobile, age, password } = req.body;

    // Check if the patient already exists
    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) {
      return res.status(400).json({ message: "Patient already exists" });
    }

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    if (
      !gender ||
      !["male", "female", "other"].includes(gender.toLowerCase())
    ) {
      return res.status(400).json({ message: "Invalid gender value" });
    }

    if (!role || !["patient", "doctor"].includes(role.toLowerCase())) {
      return res.status(400).json({ message: "Invalid role value" });
    }

    // ✅ Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save new patient
    const newPatient = await Patient.create({
      name,
      email,
      gender: gender.toLowerCase(), // force lowercase for enum match
      role: role.toLowerCase(), // force lowercase for enum match
      mobile,
      age,
      patientId: uuidv4(),
      password: hashedPassword,
    });

    res
      .status(201)
      .json({ message: "Patient registered successfully", newPatient });
  } catch (error) {
    console.error("Error registering patient:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Get all patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.status(200).json({ data: patients });
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Login a patient
export const loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body;

    const patient = await Patient.findOne({ email });
    if (!patient) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: patient._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("Error logging in patient:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Delete a patient
export const deletePatient = async (req, res) => {
  try {
    const { patientId } = req.body;

    const patient = await Patient.findByIdAndDelete(patientId);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Patient deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
