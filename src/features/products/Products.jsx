import { useState } from 'react'
import { useGetProductsQuery } from '../../services/products';

function Products() {

    const { data , error, isLoading } = useGetProductsQuery()

    return(
        <div className="mybox">
            <h2>Dummy JSON Server Products</h2>
            
            {isLoading ? (
                <img src="https://miro.medium.com/v2/resize:fit:882/format:webp/1*9EBHIOzhE1XfMYoKz1JcsQ.gif" width="50px"/>
            ) : error ? (
                <p>Error loading products. Is your JSON server running?</p>
            ) : (
                <ul>
                    {data.products && data.products.map((product) => (
                        <li key={product.id}>
                            {product.title}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
export default Products;