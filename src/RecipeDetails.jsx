import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RecipeDetails() {
  var { id } = useParams();
  var [recipe, setRecipe] = useState({});
  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe({...data}));
  }, [id]);

  return (
    <div>
      <h1>RecipeDetails</h1>
      <h3>{recipe.name}</h3>
      <img src={recipe.image} width="300px"/>
    </div>
  );
}

export default RecipeDetails;