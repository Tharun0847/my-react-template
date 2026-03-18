import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import {addtodoAction, deltodoAction} from './store/actions.js'

function Todolist(props) {
  useEffect(()=>{
    console.log("todolist rendered")
  })
  const [ntd, setNtd] = useState("");
  return (
    <div className="mybox">
      <h1>Todolist</h1>
      <input type="text" onChange={(e) => {setNtd(e.target.value)}}/>
      <button onClick={() => {props.AddFn(ntd)}}>Add Todo</button>
      <ul>
        {props.todos.map((todo, i) => {
          return (
            <li key={todo}>
              {todo}
              <button onClick={() => {props.DelFn(i)}}>Delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
function statemaptoprops(state) {
  return state.todoReducer;
}
function actionmaptoprops(dispatch){
  return {
    AddFn: (ntd) => { dispatch(addtodoAction(ntd)) },
    DelFn: (i) => { dispatch(deltodoAction(i)) }
  }
}
export default connect(statemaptoprops,actionmaptoprops)(Todolist);