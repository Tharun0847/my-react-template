import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'
import TodoList from './TodoList'

function App() {
  return (
    <div className="mybox">
      <h1 className="bg-dark text-light">Hello</h1>
      {/* <Counter></Counter> */}
      <TodoList></TodoList>
    </div>
  )
}

export default App
