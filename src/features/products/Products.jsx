import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { useGetProductsQuery, useGetProductsByVendorIdQuery } from '../../services/products';
import { AuthContext } from '../../context/AuthContext.jsx';
import AddProduct from '../../component/AddProduct.jsx';
import Checkout from './Checkout.jsx';

function Products() {
    const { user } = useContext(AuthContext);
    const [showForm, setShowForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const isVendor = user?.role === 'vendor';
    
    // Call BOTH hooks but skip the one we don't need
    const { data: allProducts, error: allErr, isLoading: allLoading } = useGetProductsQuery(undefined, {
        skip: !user || isVendor,
    });
    
    const { data: vendorProducts, error: vendorErr, isLoading: vendorLoading } = useGetProductsByVendorIdQuery(user?.id, {
        skip: !user || !isVendor,
    });

    const data = isVendor ? vendorProducts : allProducts;
    const error = isVendor ? vendorErr : allErr;
    const isLoading = isVendor ? vendorLoading : allLoading;

    // 1. If no user is logged in, do not show products
    if (!user) {
        return (
            <div className="text-center my-5 p-5 border rounded shadow-sm bg-light">
                <h3 className="text-muted">Please Login to View Products</h3>
                <p className="mb-4">You need an account to browse and buy items.</p>
                <div className="d-flex justify-content-center gap-3">
                    <Link to="/login" className="btn btn-primary px-4">Login</Link>
                    <Link to="/signup" className="btn btn-outline-primary px-4">Sign Up</Link>
                </div>
            </div>
        );
    }

    // If Vendor and showForm is true, only show the Add Product component
    if (user?.role === 'vendor' && showForm) {
        return <AddProduct onComplete={() => setShowForm(false)} />;
    }

    // If Buyer and selectedProduct is set, show Checkout
    if (user?.role === 'buyer' && selectedProduct) {
        return (
            <Checkout 
                product={selectedProduct} 
                onCancel={() => setSelectedProduct(null)} 
                onComplete={() => setSelectedProduct(null)} 
            />
        );
    }

    return(
        <div className="mybox">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-primary fw-bold">Available Products</h2>
                {/* Show the button ONLY for vendors */}
                {user?.role === 'vendor' && (
                    <button className="btn btn-primary shadow-sm" onClick={() => setShowForm(true)}>
                        <i className="bi bi-plus-lg me-1"></i> + Add New Product
                    </button>
                )}
            </div>
            
            {isLoading ? (
                <div className="text-center my-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <div className="alert alert-danger shadow-sm">Error loading products. Please try again later.</div>
            ) : (
                <div className="row g-4">
                    {data && data.map((product) => (
                        <div key={product._id || product.id} className="col-md-4 col-sm-6">
                            <div className="card h-100 shadow-sm border-0 text-start overflow-hidden">
                                {/* Fixed height image container with object-fit: contain to show full image */}
                                <div style={{ height: '220px', backgroundColor: '#f8f9fa', padding: '10px' }}>
                                    <img 
                                        src={product.image || 'https://placehold.co/300x200?text=No+Image'} 
                                        className="card-img-top h-100 w-100" 
                                        alt={product.name} 
                                        style={{ objectFit: 'contain' }} 
                                    />
                                </div>
                                
                                <div className="card-body d-flex flex-column p-3">
                                    <h5 className="card-title fw-bold text-truncate" title={product.name}>
                                        {product.name}
                                    </h5>
                                    
                                    <p className="card-text text-muted small flex-grow-1 mb-3" 
                                       style={{ 
                                           display: '-webkit-box', 
                                           WebkitLineClamp: 3, 
                                           WebkitBoxOrient: 'vertical', 
                                           overflow: 'hidden',
                                           minHeight: '4.5em'
                                       }}>
                                        {product.description || 'No description available for this product.'}
                                    </p>
                                    
                                    {/* Price and Stock Aligned at the bottom */}
                                    <div className="mt-auto pt-2 border-top">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="fs-5 fw-bold text-success">${product.price}</span>
                                            <span className={`badge ${product.stock > 0 ? 'bg-light text-dark' : 'bg-danger-subtle text-danger'} border`}>
                                                Stock: {product.stock}
                                            </span>
                                        </div>
                                        
                                        {/* Requirement 3: Show Order only for Buyers */}
                                        {user?.role === 'buyer' && (
                                            <button 
                                                className="btn btn-primary w-100 shadow-sm"
                                                disabled={product.stock <= 0}
                                                onClick={() => setSelectedProduct(product)}
                                            >
                                                {product.stock > 0 ? 'Order Now' : 'Out of Stock'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
export default Products;
