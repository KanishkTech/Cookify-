import React, { createContext, useContext, useEffect, useState } from "react";

export const recipecontext = createContext(null);

const RecipeContext = ({children}) => {
  const [data, setData] = useState([]);

  useEffect(()=>{
   setData(JSON.parse(localStorage.getItem("recipes")) || [] )
  },[])
  // console.log(data)
  return (
    <recipecontext.Provider value={{ data, setData }}>
      {children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;

//dummy data
// {
//     "id": "0",
//     "title": "Paneer Butter Masala",
//     "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     "description": "A rich and creamy tomato-based curry with paneer cubes and aromatic Indian spices.",
//     "ingredient": "Paneer, Tomato, Onion, Cream, Butter, Spices",
//     "instruction": "Saute onion and tomato, blend into puree, add spices, add paneer, simmer with cream",
//     "categories": "North Indian"
//   },
//   {
//     "id": "1",
//     "title": "Veg Biryani",
//     "image": "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
//     "description": "Layered rice and vegetables cooked with fragrant biryani masala and saffron.",
//     "ingredient": "Rice, Carrots, Beans, Peas, Curd, Biryani Masala, Saffron",
//     "instruction": "Cook rice, cook veggies with masala, layer, add saffron milk, dum cook",
//     "categories": "Hyderabadi"
//   },
//   {
//     "id": "2",
//     "title": "Oats Banana Smoothie",
//     "image": "https://images.unsplash.com/photo-1627226651296-e244911fd619?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG9hdHMlMjBiYW5hbmElMjBzbW9vdGhpZXN8ZW58MHx8MHx8fDA%3D",
//     "description": "A quick and healthy breakfast smoothie packed with fiber and protein.",
//     "ingredient": "Oats, Banana, Milk, Honey, Chia Seeds",
//     "instruction": "Blend all ingredients until smooth, serve chilled",
//     "categories": "Healthy"
//   },
//   {
//     "id": "3",
//     "title": "Grilled Chicken",
//     "image": "https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     "description": "Juicy grilled chicken marinated with herbs and spices, perfect for a high-protein meal.",
//     "ingredient": "Chicken Breast, Olive Oil, Garlic, Lemon Juice, Herbs",
//     "instruction": "Marinate chicken, grill for 6–8 mins each side, rest before serving",
//     "categories": "High Protein"
//   },
//   {
//     "id": "4",
//     "title": "Chole Bhature",
//     "image": "https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     "description": "Classic Punjabi dish with spicy chickpeas and deep-fried bhature.",
//     "ingredient": "Chickpeas, Tomato, Onion, Spices, Flour, Yogurt",
//     "instruction": "Cook chole with masala, knead dough for bhature, fry and serve hot",
//     "categories": "Punjabi"
//   },
//   {
//     "id": "5",
//     "title": "Protein Chilla",
//     "image": "https://plus.unsplash.com/premium_photo-1673052881888-00c5a32fcf40?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvdGllbnxlbnwwfHwwfHx8MA%3D%3D",
//     "description": "High-protein breakfast made with besan, moong, and vegetables.",
//     "ingredient": "Besan, Moong Dal, Onion, Tomato, Green Chilli, Spices",
//     "instruction": "Mix ingredients, pour on tawa, cook both sides till golden",
//     "categories": "Fitness"
//   }