import React from "react";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const HomePage = () => {
  return (
    <Layout>
      <section className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <motion.h1
          className="text-4xl sm:text-5xl font-extrabold text-primary mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Welcome to Health Nest
        </motion.h1>
        <p className="text-lg sm:text-xl text-secondary mb-8 max-w-xl">
          The smart way to manage your hospital operations efficiently, enhance
          patient care, and streamline daily tasks with ease.
        </p>
        <motion.a
          href="/signup"
          className="inline-block bg-accent text-primary px-6 py-3 rounded-full font-bold hover:bg-primary hover:text-accent transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.a>
      </section>
    </Layout>
  );
};

export default HomePage;
