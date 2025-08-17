import React, { useContext } from 'react';
import { recipecontext } from '../Context/RecipeContext';
import RecipeCard from '../Components/RecipeCard';

const Recipes = () => {
  const { data } = useContext(recipecontext);

  const renderRecipes = data.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  if (!renderRecipes || renderRecipes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        No recipes found. Please add some recipes first.
      </div>
    );
  }

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Your Recipes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {renderRecipes}
      </div>
    </div>
  );
};

export default Recipes;
