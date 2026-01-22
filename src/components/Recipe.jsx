import React, { useState } from "react";
import axios from "axios";

const Recipe = () => {
    const [food, setFood] = useState("");
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState("");

    const fetchRecipe = async () => {
        if (!food) {
            setError("Please enter a food item");
            return;
        }

        setError("");
        setRecipe(null);

        try {
            const res = await axios.get(
                `https://www.themealdb.com/api/json/v1/1/search.php?s=${food}`
            );

            if (!res.data.meals) {
                throw new Error();
            }

            setRecipe(res.data.meals[0]);
        } catch {
            setError("Recipe not found");
        }
    };

    return (
        <div>
            <h2>Food Recipe Finder</h2>

            <input
                placeholder="Enter Food Name"
                value={food}
                onChange={(e) => setFood(e.target.value)}
            />
            <button onClick={fetchRecipe}>Search</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {recipe && (
                <>
                    <h3>{recipe.strMeal}</h3>
                    <img src={recipe.strMealThumb} width="250" />
                    <p><b>Instructions:</b> {recipe.strInstructions}</p>
                </>
            )}
        </div>
    );
};

export default Recipe;
