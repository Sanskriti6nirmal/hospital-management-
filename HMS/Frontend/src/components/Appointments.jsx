import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import Login from "./Login";
import {
  FaCalendarPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCheckCircle,
} from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useLocation } from "react-router-dom";
import LoginContext from "../context/LoginContext";

const Appointments = () => {
  const { isLoggedIn } = useContext(LoginContext);

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newAppointment, setNewAppointment] = useState({
    patientName: "",
    doctorId: "",
    appointmentDate: new Date(),
    notes: "",
  });

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedDoctorId = queryParams.get("doctorId");

  useEffect(() => {
    // Hardcoded doctors
    setDoctors([
      { id: 1, name: "Dr. Smith", specialty: "Cardiology" },
      { id: 2, name: "Dr. Johnson", specialty: "Pediatrics" },
      { id: 3, name: "Dr. Williams", specialty: "Orthopedics" },
    ]);

    // ✅ Fetch appointments from backend
    const fetchAppointments = async () => {
      try {
        const response = await fetch("http://localhost:6005/api/appointments");
        const data = await response.json();
        setAppointments(data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();

    if (selectedDoctorId) {
      setNewAppointment((prev) => ({ ...prev, doctorId: selectedDoctorId }));
      setShowForm(true);
    }
  }, [selectedDoctorId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date) => {
    setNewAppointment((prev) => ({ ...prev, appointmentDate: date }));
  };

  const validateName = (name) => /^[A-Za-z][A-Za-z\s]{3,}$/.test(name);
  const validateDate = (date) => date > new Date();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateName(newAppointment.patientName)) {
      alert(
        "Patient name must start with a letter and be at least 4 characters."
      );
      return;
    }
    if (!validateDate(newAppointment.appointmentDate)) {
      alert("Appointment date must be in the future.");
      return;
    }

    try {
      const response = await fetch("http://localhost:6005/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAppointment),
      });

      if (!response.ok) {
        throw new Error("Failed to create appointment");
      }

      const savedAppointment = await response.json();
      setAppointments([...appointments, savedAppointment]);
      setNewAppointment({
        patientName: "",
        doctorId: "",
        appointmentDate: new Date(),
        notes: "",
      });
      setShowForm(false);
    } catch (error) {
      console.error(error);
      alert("Error creating appointment");
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await fetch(`http://localhost:6005/api/appointments/${id}`, {
        method: "DELETE",
      });
      setAppointments(appointments.filter((a) => a._id !== id));
    } catch (error) {
      console.error("Error deleting appointment:", error);
    }
  };

  const completeAppointment = async (id) => {
    try {
      await fetch(`http://localhost:6005/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Completed" }),
      });

      setAppointments(
        appointments.map((a) =>
          a._id === id ? { ...a, status: "Completed" } : a
        )
      );
    } catch (error) {
      console.error("Error updating appointment:", error);
    }
  };

  const filteredAppointments = appointments.filter(
    (a) =>
      a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctors
        .find((d) => d.id === a.doctorId)
        ?.name.toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <div className="bg-light min-h-screen p-4 sm:p-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
            Appointment Management
          </h1>

          <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-primary px-6 py-2 rounded-full font-bold flex items-center"
              onClick={() => setShowForm(!showForm)}
            >
              <FaCalendarPlus className="mr-2" />
              {showForm ? "Cancel" : "New Appointment"}
            </motion.button>

            <div className="relative w-full sm:w-auto">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search appointments..."
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-accent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg mb-8"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="patientName"
                  placeholder="Patient Name"
                  className="p-2 border border-gray-300 rounded"
                  value={newAppointment.patientName}
                  onChange={handleInputChange}
                  required
                />

                <select
                  name="doctorId"
                  className="p-2 border border-gray-300 rounded"
                  value={newAppointment.doctorId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialty}
                    </option>
                  ))}
                </select>

                <DatePicker
                  selected={newAppointment.appointmentDate}
                  onChange={handleDateChange}
                  showTimeSelect
                  dateFormat="MMMM d, yyyy h:mm aa"
                  className="p-2 border border-gray-300 rounded w-full"
                />

                <textarea
                  name="notes"
                  placeholder="Notes"
                  className="p-2 border border-gray-300 rounded"
                  value={newAppointment.notes}
                  onChange={handleInputChange}
                />
              </div>
              <button
                type="submit"
                className="mt-4 bg-accent text-primary px-6 py-2 rounded-full font-bold"
              >
                Schedule Appointment
              </button>
            </motion.form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAppointments.map((a) => (
              <motion.div
                key={a._id}
                className="bg-white p-6 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-semibold mb-2">{a.patientName}</h3>
                <p className="text-gray-600 mb-2">
                  Doctor: {doctors.find((d) => d.id == a.doctorId)?.name}
                </p>
                <p className="text-gray-600 mb-2">
                  Date: {new Date(a.appointmentDate).toLocaleString()}
                </p>
                <p className="text-gray-600 mb-4">Notes: {a.notes}</p>
                <div className="flex justify-between items-center">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      a.status === "Completed"
                        ? "bg-green-200 text-green-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {a.status}
                  </span>
                  <div>
                    <button
                      className="text-red-500 mr-2"
                      onClick={() => deleteAppointment(a._id)}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                    {a.status !== "Completed" && (
                      <button
                        className="text-green-500"
                        onClick={() => completeAppointment(a._id)}
                        title="Mark as Completed"
                      >
                        <FaCheckCircle />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <Login />
      )}
    </>
  );
};

export default Appointments;
