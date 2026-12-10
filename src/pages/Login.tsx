import { useState, type FormEvent } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, EyeOff, Eye } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = (e: FormEvent<HTMLElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    console.log("Email:", email);
    console.log("Password:", password);

    alert("Login Successfully");
    navigate("/home");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Right Side */}
        <div className="login-right">
          <div className="login-header">
            <h2>Login</h2>
          </div>

          <form onSubmit={handleLogin}>
            {/*Email */}
            <div className="login-input-group">
              <label>Email Address</label>

              <div className="login-input">
                <Mail size={19} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/*Password */}
            <div className="login-input-group">
              <label>Password</label>

              <div className="login-input">
                <Lock size={19} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
                </button>
              </div>
            </div>

            {/*Forgot Password */}
            <div className="forgot-password">
              <Link to="/forgot-password">Forgot Password</Link>
            </div>

            {/*Login Button*/}
            <button type="submit" className="login-submit">
              Login
            </button>
          </form>

          {/*Signup */}
          <p className="register-text">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>

          <button
            className="back-home"
            onClick={() => navigate("/home")}
            type="button"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
