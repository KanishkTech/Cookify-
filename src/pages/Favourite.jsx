import React, { useEffect, useState } from "react";
import RecipeCard from "../Components/RecipeCard";

const Favorite = () => {
  const [favourite, setFavourite] = useState([]);

  useEffect(() => {
    const storedFav = JSON.parse(localStorage.getItem("fav")) || [];
    setFavourite(storedFav);
  }, []);

  if (!favourite || favourite.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        💔 No favourite recipes yet. Add some!
      </div>
    );
  }

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">❤️ Your Favourite Recipes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favourite.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Favorite;
