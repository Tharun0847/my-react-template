import { useGetRecipesQuery } from '../../services/recipesApi';

function Recipes() {

    const { data , error, isLoading } = useGetRecipesQuery()

    return(
        <div className="mybox">
            <h2>Dummy JSON Server Recipes</h2>
            
            {isLoading ? (
                <img src="https://miro.medium.com/v2/resize:fit:882/format:webp/1*9EBHIOzhE1XfMYoKz1JcsQ.gif" width="50px"/>
            ) : error ? (
                <p>Error loading recipes. Is your JSON server running?</p>
            ) : (
                <ul>
                    {data.recipes && data.recipes.map((recipe) => (
                        <li key={recipe.id}>
                            {recipe.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
export default Recipes;