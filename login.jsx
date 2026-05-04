import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login button clicked (Demo only)");
  };

  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body text-center">
              
              {/* Centered Image */}
              <img 
                src="/src/assets/FootballHub.jpg" 
                alt="image"
                className="img-fluid d-block mx-auto"
                style={{width: '80px'}}
              />
              
              <h2 className="mt-3">Football Store</h2>
              <p className="text-muted">Login to your account</p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label d-block text-center">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label d-block text-center">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>
              
              <div className="mt-3">
                <p className="mb-0">
                  Not registered yet? <a href="#" className="text-decoration-none">Sign up</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;