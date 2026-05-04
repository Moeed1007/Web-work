import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Sign Up - Football Store Demo");
  };

  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body text-center">
              
              <img 
                src="/src/assets/foothub.jpg" 
                alt="Football"
                className="img-fluid d-block mx-auto"
                style={{width: '80px'}}
              />
              
              <h2 className="mt-3">Join Football Store</h2>
              <p className="text-muted">Create your account</p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label d-block text-center">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label d-block text-center">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label d-block text-center">Create Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label d-block text-center">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                
                <button type="submit" className="btn btn-success w-100">
                  Sign Up
                </button>
              </form>
              
              <div className="mt-3">
                <p className="mb-0">
                  Already have an account? <a href="#" className="text-decoration-none">Login</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;