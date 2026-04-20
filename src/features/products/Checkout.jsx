import { useState } from 'react';
import { useCreateOrderMutation } from '../../services/orderApi';

function Checkout({ product, onCancel, onComplete }) {
    const [quantity, setQuantity] = useState(1);
    const [createOrder, { isLoading }] = useCreateOrderMutation();

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (quantity > product.stock) {
            alert("Requested quantity exceeds available stock!");
            return;
        }

        const orderData = {
            products: [
                {
                    product: product._id || product.id,
                    quantity: parseInt(quantity)
                }
            ]
        };

        createOrder(orderData).then((response) => {
            if (response.data) {
                alert("Order placed successfully!");
                onComplete();
            } else if (response.error) {
                console.error("Order creation error details:", {
                    status: response.error.status,
                    data: response.error.data,
                    error: response.error.error
                });
                const errorMsg = response.error.data?.msg || response.error.data || "Server error (check console)";
                alert("Failed to place order: " + errorMsg);
            }
        });
    };

    return (
        <div className="card shadow-sm p-4 border-0">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="text-primary fw-bold mb-0">Checkout</h3>
                <button className="btn-close" onClick={onCancel}></button>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-4">
                    <img 
                        src={product.image || 'https://placehold.co/300x200?text=No+Image'} 
                        className="img-fluid rounded shadow-sm" 
                        alt={product.name} 
                    />
                </div>
                <div className="col-md-8 text-start">
                    <h4 className="fw-bold">{product.name}</h4>
                    <p className="text-muted small mb-2">{product.description}</p>
                    <div className="fs-5 fw-bold text-success mb-2">${product.price}</div>
                    <div className="badge bg-light text-dark border mb-3">Stock: {product.stock}</div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="text-start border-top pt-4">
                <div className="mb-4">
                    <label className="form-label fw-bold">Quantity</label>
                    <div className="input-group" style={{ maxWidth: '200px' }}>
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                            <i className="bi bi-dash"></i> -
                        </button>
                        <input 
                            type="number" 
                            className="form-control text-center fw-bold" 
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                            min="1"
                            max={product.stock}
                        />
                        <button 
                            type="button" 
                            className="btn btn-outline-secondary"
                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        >
                            <i className="bi bi-plus"></i> +
                        </button>
                    </div>
                </div>

                <div className="bg-light p-3 rounded mb-4 d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-muted">Total Price:</span>
                    <span className="fs-4 fw-bold text-primary">${(product.price * quantity).toFixed(2)}</span>
                </div>

                <div className="d-flex gap-2">
                    <button 
                        type="submit" 
                        className="btn btn-primary px-5 py-2 fw-bold shadow-sm"
                        disabled={isLoading || product.stock <= 0}
                    >
                        {isLoading ? (
                            <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : null}
                        Confirm Order
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-outline-secondary px-4 py-2" 
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Checkout;
