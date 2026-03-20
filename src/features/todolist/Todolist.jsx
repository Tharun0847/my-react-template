import { useSelector, useDispatch } from 'react-redux';
import {addTodo, delTodo } from './todolistSlice'
import {useState} from 'react'

function Todolist() {
    var { todos } = useSelector((state)=>state.todoReducer)
    var dispatch = useDispatch()
    var [ntd,setntd] = useState("")
    return(
        <div className="mybox">
            <input type='text' onChange={(ev)=>{setntd(ev.target.value)}}/>
            <button onClick={()=>{dispatch(addTodo(ntd))}}>AddTodo</button>
            <ul>
                {
                    todos.map((t,i)=>{
                        return(<li>
                                {t}
                                <button onClick={()=>{dispatch(delTodo(i))}}>Delete</button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
export default Todolist;