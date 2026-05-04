import { useState } from "react";

function ModifyProduct({ products, updateProduct }) {
  const [searchId, setSearchId] = useState("");
  const [foundProduct, setFoundProduct] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    image: "",
  });
  const [message, setMessage] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const product = products.find(p => p.id === parseInt(searchId));
    if (product) {
      setFoundProduct(product);
      setForm({
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        image: product.image,
      });
      setMessage("");
    } else {
      setFoundProduct(null);
      setMessage("Product not found with this ID!");
      setForm({ name: "", price: "", quantity: "", image: "" });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (foundProduct) {
      updateProduct(foundProduct.id, form);
      setMessage("Product updated successfully!");
      setSearchId("");
      setFoundProduct(null);
      setForm({ name: "", price: "", quantity: "", image: "" });
    }
  };

  return (
    <div className="card mt-3">
      <div className="card-body">
        <h4 className="card-title">Modify Product</h4>
        
        <form onSubmit={handleSearch} className="mb-4">
          <div className="row">
            <div className="col-md-8">
              <input 
                type="number" 
                className="form-control" 
                placeholder="Enter Product ID to modify" 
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
          <div className={`alert ${foundProduct ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </div>
        )}

        {foundProduct && (
          <form onSubmit={handleUpdate} className="mt-3">
            <h5>Modifying Product ID: {foundProduct.id}</h5>
            <div className="mb-3">
              <input 
                className="form-control" 
                name="name" 
                placeholder="Product Name" 
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <input 
                className="form-control" 
                name="price" 
                placeholder="Price ($)" 
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <input 
                className="form-control" 
                name="quantity" 
                placeholder="Quantity" 
                value={form.quantity}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <input 
                className="form-control" 
                name="image" 
                placeholder="Image URL" 
                value={form.image}
                onChange={handleChange}
              />
            </div>
            <button className="btn btn-warning" type="submit">Update Product</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ModifyProduct;