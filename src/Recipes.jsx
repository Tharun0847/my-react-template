import React from 'react'
function Recipes() {
    const [recipe,setRecipes] = React.useState([]);
    React.useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
            .then((res)=> res.json())
            .then((data)=>{
            console.log(data)
            setRecipes([...data.recipes])
        })
    },[])
    return(
        <div className="mybox">
                {
                    recipe.map((r)=>{
                        return <li>{r.name}</li>
                    })
                }
        </div>
    )
}
export default Recipes;