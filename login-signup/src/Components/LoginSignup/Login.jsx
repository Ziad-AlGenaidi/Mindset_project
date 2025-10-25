import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <div className="container">
      <div className="page">
        <div className="header">
          <div className="login_title">Login</div>
          <div className="no_account">
            Don’t have an account? <Link to="/"><span>Sign up</span></Link>
          </div>
        </div>

        <div className="inputs">
          <div className="input">
            <input type="email" placeholder="Email" />
          </div>
          <div className="input">
            <input type="password" placeholder="Password" />
          </div>
        </div>

        <div className="options">
          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>
          <div className="forgot">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
        </div>

        <div className="loginButton">Login</div>
      </div>
    </div>
  );
}

export default Login;
