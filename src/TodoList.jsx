import React from 'react'
import Todo from './Todo'
function TodoList() {
    const [todos, setTodos] = React.useState(['pay bills','goto goa'])
    var i1=""

    function handleAddTodo(){
        setTodos([...todos, i1])
    }

    const handleDelTodo = React.useCallback((ind)=>{
        // var temp = todos
        // temp.splice(ind, 1)
        // setTodos([...temp])

        // setTodos(todos.filter((t,i)=> i !== ind))

        setTodos((cs)=>{
            cs.splice(ind,1)
            console.log(cs)
            return [...cs]
        })
    },[])
    React.useEffect(() => {
        document.getElementById("d1").focus();
    }, []);

    return(
        <div className="mybox">
            <input id="d1" type="text" onChange={(ev)=>{i1=ev.target.value}}/>
            <button onClick={handleAddTodo}>AddTodo</button>
            <ul className="list-unstyled p-2">
                {
                    todos.map((t,i)=>{
                        return <Todo t={t} DelTodo={handleDelTodo} ind={i} key={t}></Todo>
                    })
                }
            </ul>
        </div>
    )
}
export default TodoList;