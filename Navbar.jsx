function Navbar({ setCurrentView }) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#" onClick={() => setCurrentView('dashboard')}>
          Football Store
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarScroll">
          <ul className="navbar-nav me-auto my-2 my-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setCurrentView('addProduct')}>Add Product</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setCurrentView('modifyProduct')}>Modify Product</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setCurrentView('deleteProduct')}>Delete Product</a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;