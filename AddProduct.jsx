import { useState } from "react";

function AddProduct({ addProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.price) {
      addProduct(form);
      setForm({ name: "", price: "", quantity: "", image: "" });
      alert("Product added successfully!");
    } else {
      alert("Please fill in name and price at least!");
    }
  };

  return (
    <div className="card mt-3">
      <div className="card-body">
        <h4 className="card-title">Add New Product</h4>
        <form onSubmit={handleSubmit}>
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
          <button className="btn btn-primary" type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;