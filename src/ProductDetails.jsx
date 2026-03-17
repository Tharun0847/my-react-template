import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  var { id } = useParams();
  var [product, setProduct] = useState({});
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct({ ...data }));
  }, [id]);
  return (
    <div>
        <h1>ProductDetails</h1>
        <h3>{product.title}</h3>
        <img src={product.thumbnail} width="300px" alt="" />
    </div>
  );
}

export default ProductDetails;