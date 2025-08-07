import React from "react";
import { motion } from "framer-motion";

const TermsOfService = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        className="text-4xl font-bold text-primary mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Terms of Service
      </motion.h1>

      <motion.p
        className="mb-4 text-gray-700 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        By using the Hospital Management System, you agree to comply with and be
        bound by the following terms and conditions of use.
      </motion.p>

      <motion.p
        className="mb-4 text-gray-700 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Please review these terms carefully. If you do not agree to these terms,
        you should not use this service.
      </motion.p>

      {/* Add more sections with animated <motion.p> blocks as needed */}
    </div>
  );
};

export default TermsOfService;
