import { useState } from 'react'
import { useGetTodosQuery, useAddTodoMutation, useDelTodoMutation } from '../../services/todolist';

function Todolist() {
    var [ntd, setntd] = useState("")
    
    // RTK Query: Fetch todos from your local JSON server
    const { data: apiTodos, error, isLoading } = useGetTodosQuery()

    // Mutations for adding and deleting
    const [addTodo] = useAddTodoMutation()
    const [delTodo] = useDelTodoMutation()

    const handleAdd = () => {
        if (ntd.trim()) {
            addTodo({ title: ntd }) // Sends POST request to db.json
            setntd("") // Clear input field
        }
    }

    return(
        <div className="mybox">
            <h2>JSON Server Todos (Directly to db.json)</h2>
            <input 
                type='text' 
                value={ntd}
                onChange={(ev)=>{setntd(ev.target.value)}}
                onKeyUp={(ev)=>{ if(ev.key === 'Enter') handleAdd() }}
            />
            <button onClick={handleAdd}>Add Todo</button>
            
            {isLoading ? (
                <p>Loading Todos...</p>
            ) : error ? (
                <p>Error loading todos. Is your JSON server running?</p>
            ) : (
                <ul>
                    {apiTodos && apiTodos.map((todo) => (
                        <li key={todo.id}>
                            {todo.title}
                            <button onClick={() => delTodo(todo.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
export default Todolist;