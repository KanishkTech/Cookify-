"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-orange-50 to-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl text-center"
      >
        <h1 className="text-4xl font-bold text-orange-600 mb-4">About Us</h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Welcome to <span className="font-bold text-orange-500">Cookify</span>, 
          your go-to place for discovering delicious and easy-to-make recipes. 
          Whether you are a beginner in the kitchen or a cooking enthusiast, 
          our collection of recipes will help you bring flavors to life.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white shadow-xl rounded-2xl p-6"
        >
          <h2 className="text-2xl font-semibold text-orange-600 mb-3">Our Mission</h2>
          <p className="text-gray-600">
            To inspire people to cook at home, eat healthier, 
            and explore different cuisines while enjoying the art of cooking.
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center space-x-6">
          <motion.a
            href="/"
            whileHover={{ scale: 1.1 }}
            className="px-5 py-2 bg-orange-500 text-white rounded-full shadow-lg"
          >
            Home
          </motion.a>
          <motion.a
            href="/recipes"
            whileHover={{ scale: 1.1 }}
            className="px-5 py-2 bg-gray-800 text-white rounded-full shadow-lg"
          >
            Explore Recipes
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
