import { useGetMyOrdersQuery } from '../../services/orderApi';

function MyOrders() {
    const { data: orders, isLoading, error } = useGetMyOrdersQuery();

    if (isLoading) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return <div className="alert alert-danger">Error loading orders.</div>;
    }

    // DEBUG: Help identify why images might be missing
    if (orders && orders.length > 0) {
        console.log("My Orders Data Sample:", orders[0]);
    }

    return (
        <div className="container py-4">
            <h2 className="text-primary fw-bold mb-4 text-start">My Order History</h2>
            
            {!orders || orders.length === 0 ? (
                <div className="card p-5 text-center shadow-sm">
                    <i className="bi bi-cart-x display-1 text-muted mb-3"></i>
                    <h4 className="text-muted">You haven't placed any orders yet.</h4>
                    <p>Go to the products page to start shopping!</p>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover align-middle shadow-sm rounded overflow-hidden">
                        <thead className="table-dark">
                            <tr>
                                <th>Product</th>
                                <th>Details</th>
                                <th>Total Price</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td>
                                        <div className="d-flex align-items-center gap-3">
                                            {order.products.map((p, idx) => {
                                                // Try finding image in 3 places: snapshot, populated product, or placeholder
                                                const imgUrl = p.image || p.product?.image || 'https://placehold.co/60x60?text=No+Image';
                                                return (
                                                    <img 
                                                        key={idx}
                                                        src={imgUrl} 
                                                        alt={p.product?.name || 'Product'}
                                                        className="rounded shadow-sm"
                                                        style={{ width: '60px', height: '60px', objectFit: 'contain', backgroundColor: '#f8f9fa' }}
                                                        onError={(e) => {
                                                            e.target.src = 'https://placehold.co/60x60?text=Error';
                                                        }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </td>
                                    <td>
                                        <ul className="list-unstyled mb-0 text-start">
                                            {order.products.map((p, idx) => (
                                                <li key={idx}>
                                                    <span className="fw-bold">{p.product?.name || 'Product'}</span> 
                                                    <span className="text-muted ms-2">x{p.quantity}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <small className="text-muted d-block mt-1">Order ID: {order._id.substring(0, 10)}...</small>
                                    </td>
                                    <td className="fw-bold text-success">${order.totalPrice.toFixed(2)}</td>
                                    <td>
                                        <span className={`badge ${
                                            order.status === 'delivered' ? 'bg-success' : 
                                            order.status === 'pending' ? 'bg-warning text-dark' : 
                                            'bg-info'
                                        }`}>
                                            {order.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="small text-muted">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default MyOrders;
