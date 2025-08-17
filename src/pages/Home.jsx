import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const recipes = [
  { id: 1, title: "Spicy Veggie Pasta", image: "https://images.unsplash.com/photo-1709201417401-5c72ed84f191?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnJTIwcGFzdGF8ZW58MHx8MHx8fDA%3D" },
  { id: 2, title: "Healthy Green Salad", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2FsYWR8ZW58MHx8MHx8fDA%3D" },
  { id: 3, title: "Cheesy Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D" },
  { id: 4, title: "Berry Smoothie", image: "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FrZXxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 5, title: "Chocolate Cake", image: "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FrZXxlbnwwfHwwfHx8MA%3D%3D" },
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-orange-50">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-extrabold text-green-600">🍃 Fresh Recipes Everyday</h1>
        <p className="text-gray-600 mt-4 text-lg max-w-xl mx-auto">
          Discover healthy, delicious, and easy-to-cook recipes for every occasion.
        </p>
        <Link
          to="/recipes"
          className="mt-6 inline-block bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transform transition"
        >
          Explore Recipes
        </Link>
      </section>

      {/* Infinite Carousel */}
      <section className="overflow-hidden relative py-10">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ ease: "linear", duration: 15, repeat: Infinity }}
        >
          {[...recipes, ...recipes].map((recipe, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden min-w-[250px] hover:shadow-2xl hover:scale-105 transform transition"
            >
              <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold text-lg text-green-700">{recipe.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

    </div>
  );
};

export default HomePage;
