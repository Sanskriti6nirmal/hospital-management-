import React from "react";
import { FaCalendarPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DoctorModal = ({ doctor, onClose, isOpen }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleBookAppointment = () => {
    navigate(`/appointments?doctorId=${doctor.id}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
      <div className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-lg">
        <button
          className="absolute top-2 right-2 text-2xl font-bold text-gray-500 hover:text-gray-700"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <div className="flex flex-col items-center text-center">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-accent"
          />
          <h2 className="text-2xl font-bold text-primary mb-1">
            {doctor.name}
          </h2>
          <p className="text-lg text-gray-600 mb-2">{doctor.specialty}</p>
          <p className="text-gray-700 mb-1">
            Experience: {doctor.experience} years
          </p>
          <p className="text-gray-700 mb-1">Patients: {doctor.patients}</p>
          <p className="text-gray-600 mb-4">{doctor.bio}</p>

          <button
            className="bg-accent text-primary px-6 py-2 rounded-full font-bold flex items-center hover:bg-primary hover:text-accent transition duration-300"
            onClick={handleBookAppointment}
          >
            <FaCalendarPlus className="mr-2" />
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorModal;
