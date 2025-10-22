import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Register.css'; // Reusing the same styles

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className="register-page">
      <nav className="navbar">
        <Link to="/" className="logo">HH Beauty Salon</Link>
      </nav>
      
      <div className="register-container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" className="register-button">
            Login
          </button>
        </form>
        
        <div className="login-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login; 