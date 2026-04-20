import { useFormik } from "formik";
import { useAddProductMutation } from "../services/products";

function AddProduct({ onComplete }) {
  const [addProduct] = useAddProductMutation();

  const sform = useFormik({
    initialValues: {
      name: '',
      description: '',
      price: '',
      stock: '',
      image: 'https://placehold.co/600x400?text=Product+Image',
    },
    onSubmit: (values) => {
      // Ensure image is not empty before submitting
      const finalValues = {
        ...values,
        image: values.image.trim() || 'https://placehold.co/600x400?text=Product+Image'
      };
      
      addProduct(finalValues).then(() => {
        alert("Product Added Successfully!");
        onComplete(); // Go back to the dashboard or list
      });
    },
  });

  return (
    <div className="card p-4 shadow-sm border-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-primary fw-bold mb-0">Add New Product</h3>
        <button type="button" className="btn-close" onClick={onComplete}></button>
      </div>

      <form onSubmit={sform.handleSubmit}>
        <div className="mb-3 text-start">
          <label className="form-label fw-bold">Product Name</label>
          <input 
            type="text" 
            className="form-control" 
            {...sform.getFieldProps("name")} 
            placeholder="e.g. Wireless Headphones" 
            required
          />
        </div>
        
        <div className="mb-3 text-start">
          <label className="form-label fw-bold">Description</label>
          <textarea 
            className="form-control" 
            rows="3" 
            {...sform.getFieldProps("description")} 
            placeholder="Describe the product features and quality..."
            required
          ></textarea>
        </div>
        
        <div className="row">
          <div className="col-md-6 mb-3 text-start">
            <label className="form-label fw-bold">Price ($)</label>
            <div className="input-group">
              <span className="input-group-text">$</span>
              <input 
                type="number" 
                className="form-control" 
                {...sform.getFieldProps("price")} 
                placeholder="0.00" 
                min="0.01"
                step="0.01"
                required
              />
            </div>
          </div>
          <div className="col-md-6 mb-3 text-start">
            <label className="form-label fw-bold">Stock Quantity</label>
            <input 
              type="number" 
              className="form-control" 
              {...sform.getFieldProps("stock")} 
              placeholder="0" 
              min="1"
              required
            />
          </div>
        </div>
        
        <div className="mb-4 text-start">
          <label className="form-label fw-bold">Image URL</label>
          <input 
            type="text" 
            className="form-control" 
            {...sform.getFieldProps("image")} 
            placeholder="https://example.com/image.jpg" 
          />
          <div className="form-text text-muted mt-2">
            Tip: You can use a direct link to an image (e.g. from Unsplash or Google Images).
          </div>
        </div>

        {/* Live Preview of the Image */}
        {sform.values.image && (
          <div className="mb-4 text-start border rounded p-3 bg-light">
            <label className="form-label fw-bold d-block mb-2">Image Preview</label>
            <img 
              src={sform.values.image} 
              alt="Preview" 
              className="rounded shadow-sm" 
              style={{ maxHeight: '150px', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'https://placehold.co/300x200?text=Invalid+Image+URL';
              }}
            />
          </div>
        )}
        
        <div className="d-flex gap-2 pt-3 border-top">
          <button type="submit" className="btn btn-primary px-5 py-2 fw-bold shadow-sm">
            Create Product
          </button>
          <button type="button" className="btn btn-outline-secondary px-4 py-2" onClick={onComplete}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
