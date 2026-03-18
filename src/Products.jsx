import React from "react";
import { connect } from "react-redux";

function Products(props) {
//   console.log(props);
  React.useEffect(()=>{
    console.log("products rendered")
  })
  return (
    <div className="mybox">
      <h1>Products</h1>
      <ul>
        {props. products.map((pr) => {
          return <li>{pr.title}</li>;
        })}
      </ul>
    </div>
  );
}
function statemaptoprops(state){
  return state.productsReducer;
}
function actionmaptoprops(dispatch){
  return {}
}
export default connect(statemaptoprops,actionmaptoprops)(Products);