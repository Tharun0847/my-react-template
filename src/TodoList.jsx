import {useTodoList} from './hooks/useTodoList'
import React from 'react'

function TodoList() {
    const [todos,addTodo,delTodo] = useTodoList();
    // var ntodo = ""
    const [ntodo,setntodo] = React.useState("")
    return(
        <div className="mybox">
            <input type="text" onChange={(ev)=>{setntodo(ev.target.value)}}/>
            <button onClick={()=>{addTodo(ntodo)}}>Add</button>
            <ul>
                {
                    todos.map((t,i)=>{
                        return (
                            <li>
                                {t}
                                <button onClick={()=>{delTodo(i)}}>Del</button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
export default TodoList;