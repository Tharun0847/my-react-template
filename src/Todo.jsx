import React from 'react'
function Todo({t, DelTodo, ind}) {
    React.useEffect(()=>{
        console.log(t + "mounted")
        // return function(){
        //     console.log(t + " un-mounted")
        // };
    },[])

    React.useEffect(()=>{
        console.log(t +" re-rendered")
    })

    return(
        <li className="border rounded p-2 m-2 w-25">
            {t}
            <button onClick={()=>{DelTodo(ind)}}>Del</button>
        </li>
    )
}
export default React.memo(Todo);