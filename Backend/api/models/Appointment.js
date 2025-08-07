import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    doctorId: { type: Number, required: true }, // Adjust type if your doctorId is ObjectId
    appointmentDate: { type: Date, required: true },
    notes: { type: String },
    status: { type: String, default: "Scheduled" },
  },
  { timestamps: true }
);

const Appointment = mongoose.model("Appointment", AppointmentSchema);

export default Appointment;
