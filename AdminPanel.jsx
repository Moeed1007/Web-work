import { useState } from "react";
import AddProduct from "./AddProduct";
import ModifyProduct from "./ModifyProduct";
import DeleteProduct from "./DeleteProduct";
import ProductTable from "./ProductTable";

function AdminPanel({ currentView }) {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    const updated = products.map(product => 
      product.id === id ? { ...updatedProduct, id: product.id } : product
    );
    setProducts(updated);
  };

  const deleteProduct = (id) => {
    const updated = products.filter(product => product.id !== id);
    setProducts(updated);
  };

  return (
    <div className="container mt-4">
      {currentView === 'addProduct' && (
        <AddProduct addProduct={addProduct} />
      )}
      
      {currentView === 'modifyProduct' && (
        <ModifyProduct products={products} updateProduct={updateProduct} />
      )}
      
      {currentView === 'deleteProduct' && (
        <DeleteProduct products={products} deleteProduct={deleteProduct} />
      )}
      
      {currentView === 'dashboard' && (
        <div>
          <h2>Dashboard - Football Store</h2>
          <div className="row mt-4">
            <div className="col-md-4">
              <div className="card text-white bg-primary mb-3">
                <div className="card-body">
                  <h5 className="card-title">Total Products</h5>
                  <p className="display-4">{products.length}</p>
                </div>
              </div>
            </div>
            <div className="col-md-8">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Product List</h5>
                  <ProductTable products={products} isDashboard={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;