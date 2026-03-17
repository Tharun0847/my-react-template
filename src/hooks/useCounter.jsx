import React from 'react'

export function useCounter(){
    const [count,setCount] = React.useState(0)
    function inCount(){
        setCount(count+1)
    }
    function deCount(){
        setCount(count-1)
    }
    return [count,inCount,deCount]
}