import React, { useContext, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { recipecontext } from "../Context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const RecipeDetail = () => {
  const { id } = useParams();
  const { data, setData } = useContext(recipecontext);
  const navigate = useNavigate();

  // ✅ Find the recipe by id (allow string/number)
  const recipe = data.find((item) => item.id == id);

  // ✅ Update handler
  const SubmitHandler = (updatedRecipe) => {
    const index = data.findIndex((item) => item.id == id);
    if (index === -1) return;

    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...updatedRecipe };

    setData(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata));

    toast.success("Updated Successfully");
    navigate("/recipes");
  };

  // ✅ Delete handler
  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this recipe?");
    if (!confirmDelete) return;

    const updatedData = data.filter((item) => item.id != id);
    setData(updatedData);
    localStorage.setItem("recipes", JSON.stringify(updatedData));

    const favData = JSON.parse(localStorage.getItem("fav")) || [];
    const updatedFav = favData.filter((f) => f.id != id);
    localStorage.setItem("fav", JSON.stringify(updatedFav));

    // Agar tum context/state me bhi `favourite` use kar rahe ho:
    setFavourite(updatedFav);

    navigate("/recipes");
  };

  // ✅ Favourites
  const [favourite, setFavourite] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  const favHandler = () => {
    if (favourite.some((f) => f.id == recipe?.id)) return; // prevent duplicate
    const copyfav = [...favourite, recipe];
    setFavourite(copyfav);
    localStorage.setItem("fav", JSON.stringify(copyfav));
  };

  const unFavHandler = () => {
    const filterFav = favourite.filter((f) => f.id != recipe?.id);
    setFavourite(filterFav);
    localStorage.setItem("fav", JSON.stringify(filterFav));
  };

  const isFav = favourite.some((f) => f.id == recipe?.id);

  // ✅ If recipe not found
  if (!recipe) {
    return (
      <div className="text-center mt-20 text-red-500 text-xl font-semibold">
        Recipe not found!
      </div>
    );
  }

  // ✅ Form with default values
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: recipe?.title,
      image: recipe?.image,
      description: recipe?.description,
      ingredient: recipe?.ingredient,
      instruction: recipe?.instruction,
      categories: recipe?.categories,
    },
  });

  const { title, image, description, ingredient, instruction, categories } = recipe;

  return (
    <div className="flex gap-10">
      {/* Recipe Card */}
      <div className="max-w-4xl min-w-xl mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg">
        {/* Back + Actions */}
        <div className="mb-4 flex justify-between items-center">
          <Link to="/recipes" className="text-blue-500 hover:underline">
            ← Back to Recipes
          </Link>
          <div className="flex items-center gap-5">
            <button
              onClick={handleDelete}
              className="text-sm bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              Delete
            </button>
            <div className="relative">
              {isFav ? (
                <i
                  onClick={unFavHandler}
                  className="text-3xl text-red-600 ri-heart-fill cursor-pointer"
                ></i>
              ) : (
                <i
                  onClick={favHandler}
                  className="text-3xl text-red-600 ri-heart-line cursor-pointer"
                ></i>
              )}
            </div>
          </div>
        </div>

        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover rounded-lg mb-6"
        />

        {/* Title + Category */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
          <span className="bg-green-200 text-green-800 px-3 py-1 text-sm rounded-full capitalize">
            {categories}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-700 mb-6">{description}</p>

        {/* Ingredients */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2 text-gray-800">🧂 Ingredients</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            {ingredient.split(",").map((item, index) => (
              <li key={index}>{item.trim()}</li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2 text-gray-800">📝 Instructions</h2>
          <ol className="list-decimal list-inside text-gray-600 space-y-1">
            {instruction.split(",").map((step, index) => (
              <li key={index}>{step.trim()}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Update Form */}
      <form
        onSubmit={handleSubmit(SubmitHandler)}
        className="w-1/3 mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Update Recipe
        </h2>

        {/* Image */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Image URL</label>
          <input
            type="url"
            placeholder="Enter image URL"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("image")}
          />
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
          <input
            type="text"
            placeholder="Enter recipe title"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("title")}
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
          <textarea
            placeholder="Write description"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("description")}
          ></textarea>
        </div>

        {/* Ingredients */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Ingredients</label>
          <textarea
            placeholder="Write ingredients separated by commas"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("ingredient")}
          ></textarea>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Instructions</label>
          <textarea
            placeholder="Write instructions separated by commas"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("instruction")}
          ></textarea>
        </div>

        {/* Category */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
          <select
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register("categories")}
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="supper">Supper</option>
            <option value="dinner">Dinner</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-600 transition"
          >
            Save Recipe
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecipeDetail;
