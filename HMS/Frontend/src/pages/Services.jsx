import React from "react";
import { motion } from "framer-motion";
import {
  FaUserMd,
  FaCalendarAlt,
  FaFileMedical,
  FaMoneyBillWave,
  FaBoxes,
  FaUsers,
  FaChartBar,
  FaVideo,
} from "react-icons/fa";

const Services = () => {
  const services = [
    { icon: FaUserMd, name: "Patient Management" },
    { icon: FaCalendarAlt, name: "Appointment Scheduling" },
    { icon: FaFileMedical, name: "Electronic Health Records (EHR)" },
    { icon: FaMoneyBillWave, name: "Billing and Invoicing" },
    { icon: FaBoxes, name: "Inventory Management" },
    { icon: FaUsers, name: "Staff Management" },
    { icon: FaChartBar, name: "Reporting and Analytics" },
    { icon: FaVideo, name: "Telemedicine Integration" },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        className="text-4xl font-bold text-primary mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Our Services
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-md cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <service.icon className="text-3xl text-accent" />
            <span className="text-lg font-medium text-gray-800">
              {service.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
