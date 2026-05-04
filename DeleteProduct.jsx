import { useState } from "react";

function DeleteProduct({ products, deleteProduct }) {
  const [searchId, setSearchId] = useState("");
  const [foundProduct, setFoundProduct] = useState(null);
  const [message, setMessage] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const product = products.find(p => p.id === parseInt(searchId));
    if (product) {
      setFoundProduct(product);
      setMessage("");
    } else {
      setFoundProduct(null);
      setMessage("Product not found with this ID!");
    }
  };

  const handleDelete = () => {
    if (foundProduct && window.confirm(`Are you sure you want to delete "${foundProduct.name}"?`)) {
      deleteProduct(foundProduct.id);
      setMessage("Product deleted successfully!");
      setFoundProduct(null);
      setSearchId("");
    }
  };

  return (
    <div className="card mt-3">
      <div className="card-body">
        <h4 className="card-title">Delete Product</h4>
        
        <form onSubmit={handleSearch} className="mb-4">
          <div className="row">
            <div className="col-md-8">
              <input 
                type="number" 
                className="form-control" 
                placeholder="Enter Product ID to delete" 
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <button className="btn btn-info w-100" type="submit">Search Product</button>
            </div>
          </div>
        </form>

        {message && (
          <div className={`alert ${foundProduct ? 'alert-warning' : 'alert-danger'}`}>
            {message}
          </div>
        )}

        {foundProduct && (
          <div className="card mt-3">
            <div className="card-body">
              <h5>Product Found:</h5>
              <p><strong>ID:</strong> {foundProduct.id}</p>
              <p><strong>Name:</strong> {foundProduct.name}</p>
              <p><strong>Price:</strong> ${foundProduct.price}</p>
              <p><strong>Quantity:</strong> {foundProduct.quantity}</p>
              {foundProduct.image && <img src={foundProduct.image} width="100" className="img-fluid" alt={foundProduct.name} />}
              <div className="mt-3">
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete This Product
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeleteProduct;