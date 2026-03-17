import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Counter from './Counter.jsx'
// import Recipes from './Recipes.jsx'
import TodoList from './TodoList'
import UseRef from './useRef'
import { MyContext } from "./MyContext";
import A from './A'

function App() {
  const [count,setCount] = useState(100)
  return (
    <MyContext.Provider value={[count,setCount]}>
      <div className="mybox">
        <h1 className="bg-dark text-light">Hello,   count:{count}</h1>
        <button onClick={()=>{setCount(count+1)}}>Inc</button>
        {/* <TodoList></TodoList> */}
        {/* <Counter ></Counter> */}
        {/* <Recipes></Recipes> */}
        {/* <UseRef></UseRef> */}
        <A></A>
    </div>
    </MyContext.Provider>
  )
}

export default App
