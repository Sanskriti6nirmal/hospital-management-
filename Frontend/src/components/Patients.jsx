import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUserPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    mobile: "",
    email: "",
    password: "", // Add password field
  });

  const handleInputChange = (e) => {
    setNewPatient({ ...newPatient, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPatient.name.trim().length < 4) {
      alert("Name must be at least 4 characters.");
      return;
    }
    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(newPatient.mobile)) {
      alert("Contact must be a 10-digit number.");
      return;
    }
    if (!newPatient.password || newPatient.password.length < 4) {
      alert("Password must be at least 4 characters.");
      return;
    }

    // Send to backend API:
    try {
      const payload = {
        name: newPatient.name,
        email: newPatient.email,
        password: newPatient.password,
        gender: newPatient.gender.toLowerCase(), // 👈 lowercase!
        role: "patient", // Or "doctor" if needed
        mobile: newPatient.mobile,
        age: parseInt(newPatient.age),
        patientId: Math.random().toString(36).substring(2, 10),
      };

      await axios.post("http://localhost:6005/api/patients/register", payload);

      alert("Patient added successfully!");
      setPatients([payload, ...patients]);
      setShowForm(false);
      setNewPatient({
        name: "",
        age: "",
        gender: "",
        mobile: "",
        email: "",
        password: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add patient.");
    }
  };

  const deletePatient = async (id) => {
    setPatients(patients.filter((p) => p.patientId !== id));
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-light min-h-screen p-4 sm:p-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-8">
        Patient Management
      </h1>

      <div className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-accent text-primary px-6 py-2 rounded-full font-bold flex items-center"
          onClick={() => setShowForm(!showForm)}
        >
          <FaUserPlus className="mr-2" />
          {showForm ? "Cancel" : "Add New Patient"}
        </motion.button>

        <div className="relative w-full sm:w-auto">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search patients..."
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
          className="bg-white p-6 rounded-3xl shadow-lg mb-8"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Patient Name"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Patient Email"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.email}
              onChange={handleInputChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.password}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.age}
              onChange={handleInputChange}
              required
            />
            <select
              name="gender"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.gender}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <input
              type="tel"
              name="mobile"
              placeholder="Contact Number"
              className="p-3 border border-gray-300 rounded-lg"
              value={newPatient.mobile}
              onChange={handleInputChange}
              required
            />
          </div>
          <button
            type="submit"
            className="mt-6 bg-accent text-primary px-6 py-2 rounded-full font-bold"
          >
            Add Patient
          </button>
        </motion.form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((p, idx) => (
          <motion.div
            key={idx}
            className="bg-white p-6 rounded-3xl shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h3 className="text-xl font-semibold text-primary mb-2">
              {p.name}
            </h3>
            <p className="text-gray-600 mb-1">Age: {p.age}</p>
            <p className="text-gray-600 mb-1">Gender: {p.gender}</p>
            <p className="text-gray-600 mb-4">Contact: {p.mobile}</p>
            <div className="flex justify-end">
              <button className="text-blue-500 mr-3 hover:text-blue-700">
                <FaEdit />
              </button>
              <button
                onClick={() => deletePatient(p.patientId)}
                className="text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Patients;
