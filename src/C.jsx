import React from 'react'
import {MyContext} from './MyContext'

function C() {
    var [count,setCount] = React.useContext(MyContext)
    return(
        <div className="mybox">
            <h1>C, Count: {count}</h1>
            <button onClick={()=>{setCount(count+1)}}>Inc</button>
        </div>
    )
}
export default C;