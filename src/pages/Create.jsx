import { nanoid } from 'nanoid';
import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { recipecontext } from '../Context/RecipeContext';
import { toast } from 'react-toastify';
import { Navigate, useNavigate } from 'react-router-dom';


const Create = () => {
  const navigate = useNavigate()
  const { data, setData } = useContext(recipecontext);
  const { register, handleSubmit, reset } = useForm();

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();
    const copyData = [...data]
    copyData.push(recipe)
    setData(copyData)
    localStorage.setItem('recipes',JSON.stringify(copyData))
    // setData([...data, recipe]);
    toast.success("New Recipe Added")

    reset();
    navigate('/recipes')
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex items-center justify-center">
      <form
        onSubmit={handleSubmit(SubmitHandler)}
        className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">Create a New Recipe</h2>

        {/* Image */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Image URL</label>
          <input
            type="url"
            placeholder="Enter image URL"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('image')}
          />
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
          <input
            type="text"
            placeholder="Enter recipe title"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('title')}
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
          <textarea
            placeholder="Write description"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('description')}
          ></textarea>
        </div>

        {/* Ingredients */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Ingredients</label>
          <textarea
            placeholder="Write ingredients separated by commas"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('ingredient')}
          ></textarea>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Instructions</label>
          <textarea
            placeholder="Write instructions separated by commas"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('instruction')}
          ></textarea>
        </div>

        {/* Category */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
          <select
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            {...register('categories')}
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

export default Create;
