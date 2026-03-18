import { connect } from "react-redux";
import {useEffect} from 'react';
import {incAction, decAction} from './store/actions.js'

function Counter(props) {
//   console.log(props);
  useEffect(()=>{
    console.log("counter rendered")
  })
  return (
    <div className="mybox">
      <h1>Counter:{props.count}</h1>
      <button onClick={() => {props.IncFn()}}>Increment</button>
      <button onClick={() => {props.DecFn()}}>Decrement</button>
    </div>
  );
}
function mapstatetoprops(state){
  return state.counterReducer;
}
function mapactiontoprops(dispatch){
  return {
    IncFn:() => { dispatch(incAction()) },
    DecFn: () => { dispatch(decAction()) },
  }
}
export default connect(mapstatetoprops,mapactiontoprops)(Counter);