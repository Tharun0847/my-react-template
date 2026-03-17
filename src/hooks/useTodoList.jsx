import React from 'react'

export function useTodoList(){
    const [todos,setTodos] = React.useState(['pay bills','goto goa'])
    function AddTodo(nt) {
        setTodos((ctodos)=>{
            ctodos.push(nt)
            return [...ctodos]
        })
    }
    function DelTodo(ind){
        setTodos((ctodos)=>{
            ctodos.splice(ind,1)
            return [...ctodos]
        })
    }
    return [todos,AddTodo,DelTodo]
}