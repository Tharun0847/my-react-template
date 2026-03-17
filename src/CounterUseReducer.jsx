import React, {useReducer} from 'react';
function countreducer(state,action){
    if(action.type=='INC'){
        return { count: state.count+1 }
    }
    if(action.type=='DEC'){
        return { count: state.count-1 }
    }
}
function CounterUseReducer(){
    var [state, dispatch] = useReducer(countreducer, {count:0})
    return (
        <div>
            <h2>Counter: {state.count}</h2>
            <button onClick={()=>{dispatch({type: "INC"})}}>Increment</button>
            <button onClick={()=>{dispatch({type: "DEC"})}}>Decrement</button>
        </div>
    )
}
export default CounterUseReducer;