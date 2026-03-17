import React from 'react'
function Counter() {
    const [count,upcont] = React.useState(0)
    return (
        <div className="mybox">
            <h1>Counter:{count}</h1>
        </div>
    )
}
export default Counter