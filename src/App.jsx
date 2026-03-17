import { useState } from 'react'
import './App.css'
import {Link, Outlet} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="mybox">
      <h1 className="mybox">Hello</h1>
      <Link to='/CounterUseReducer'>Counter</Link>
      <br/>
      <Link to='/TodoListUseReducer'>TodoList</Link>
      {/* <br/>
      <Link to='/Products'>Products</Link>
      <br/>
      <Link to='/Recipes'>Recipes</Link>
      <br/> */}
      <Outlet></Outlet>
    </div>
  )
}

export default App
