
import { Link } from 'react-router-dom';

const RecipeCard = (props) => {
  const { title, id,image, description, categories } = props.recipe;

 

  return (
    <>
    
    <Link
      to={`/recipe/details/${id}`}
      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">{title}</h2>
        <p className="text-sm text-gray-600 mb-2">
          {description.slice(0, 100)}...{' '}
          <span className="text-blue-500 underline">more</span>
        </p>

        <div className='flex justify-between '>
          <div className="text-xs text-white inline-block bg-blue-400 px-2 py-1 rounded">
          {categories}
        </div>
        
        </div>
      </div>
    </Link>

    </>
  );
};

export default RecipeCard;
