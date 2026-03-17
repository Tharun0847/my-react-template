import {useCounter} from './hooks/useCounter'

function Counter() {
    const [count,Inc,Dec] = useCounter();
    return(
        <div className="mybox">
            <h2>Count: {count}</h2>
            <button onClick={()=>{Inc()}}>Inc</button>
            <button onClick={()=>{Dec()}}>Dec</button>
        </div>
    )
}
export default Counter;