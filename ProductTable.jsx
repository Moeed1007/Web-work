function ProductTable({ products, isDashboard = false }) {
  if (products.length === 0) {
    return (
      <div className="alert alert-info">
        No products added yet.
      </div>
    );
  }

  const displayProducts = isDashboard ? products.slice(0, 5) : products;

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>ID</th>
          </tr>
        </thead>
        <tbody>
          {displayProducts.map((p, index) => (
            <tr key={index}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.quantity}</td>
              <td>{p.id}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {isDashboard && products.length > 5 && (
        <p className="text-muted">Showing 5 of {products.length} products</p>
      )}
    </div>
  );
}

export default ProductTable;