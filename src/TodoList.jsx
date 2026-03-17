import React from 'react'

function TodoList() {
    const [todos, setTodos] = React.useState(['pay bills','goto goa'])
    var i1=""
    function handleAddTodo(){
        setTodos([...todos, i1])
    }
    React.useEffect(() => {
        document.getElementById("d1").focus();
    }, []);

    return(
        <div className="mybox">
            <input id="d1" type="text" onChange={(ev)=>{i1=ev.target.value}}/>
            <button onClick={handleAddTodo}>AddTodo</button>
            <ul className="list-unstyled p-2">
                {
                    todos.map((t)=>{
                        return <li>{t}</li>
                    })
                }
            </ul>
        </div>
    )
}
export default TodoList;