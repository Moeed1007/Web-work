function LandingPage() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src="/src/assets/foothub.jpg" alt="Logo" /> Football Store
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Products</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <img src="/src/assets/fcb3.jpg" alt="Hero Image" className="img-fluid mb-3" />
          <h1 className="display-4">Welcome to Football Store</h1>
          <p className="lead">Your one-stop shop for all football merchandise</p>
          <button className="btn btn-light btn-lg mt-3">Shop Now</button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-0">© 2024 Football Store. All rights reserved.</p>
          <p className="mb-0 mt-2">
            <a href="#" className="text-white text-decoration-none me-3">Privacy Policy</a>
            <a href="#" className="text-white text-decoration-none">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;