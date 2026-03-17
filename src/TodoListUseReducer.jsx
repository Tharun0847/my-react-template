import {useReducer, useState} from 'react';

function todolistreducer(state,action){
    if(action.type=='ADDTODO'){
        return { todos: [...state.todos,action.payload] }
    }
    if(action.type=='DELTODO'){
        return { todos: [...state.todos.filter((t,i)=> i!==action.payload )]}
    }
}
function TodoListUseReducer(){
    var [state,dispatch] = useReducer(todolistreducer, {todos: ['goto gooa','pay bills']})
    const [ntd,setntd] = useState("")
    return(
        <div>
            <input type='text' onChange={(ev)=>setntd(ev.target.value)}/>
            <button onClick={()=>{dispatch({type: 'ADDTODO', payload: ntd})}}>Add</button>
            <ul>
                {
                    state.todos.map((t,i)=>{
                        return (<li>
                            {t}
                            <button onClick={()=>{dispatch({type: 'DELTODO', payload: i})}}>Delete</button>
                        </li>)
                    })
                }
            </ul>
        </div>
    )
}
export default TodoListUseReducer;