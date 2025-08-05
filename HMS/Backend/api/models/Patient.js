// models/Patient.js

import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  patientId: {
    type: String,
    required: true,
    unique: true,
  },
  name: String,
  email: String,
  gender: {
    type: String,
    enum: ["male", "female", "other"], // ✅ lowercase enum
    required: true,
  },
  role: {
    type: String,
    enum: ["patient", "doctor"], // ✅ lowercase enum
    required: true,
  },
  mobile: String,
  age: Number,
  password: String,
});

// ✅ This is how you create the model & export it as default
const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
