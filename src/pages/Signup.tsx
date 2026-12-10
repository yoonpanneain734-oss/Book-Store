import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import { UserRound, Lock, Mail, Phone, EyeOff, Eye } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    alert("Registration successful!");
    navigate("/home");
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        {/* Header */}
        <div className="signup-header">
          <h1>Create Account</h1>
          <p>Sign up and start your reading journey.</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup}>
          {/* Full Name */}
          <div className="signup-input-group">
            <label>Full Name</label>

            <div className="signup-input">
              <UserRound size={19} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="signup-input-group">
            <label>Email Address</label>

            <div className="signup-input">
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

          {/* Phone */}
          <div className="signup-input-group">
            <label>Phone Number</label>

            <div className="signup-input">
              <Phone size={19} />
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="signup-input-group">
            <label>Password</label>

            <div className="signup-input">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="signup-input-group">
            <label>Confirm Password</label>
            <div className="signup-input">
              <Lock size={19} />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="signup-password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <Eye size={19} /> : <EyeOff size={19} />}
              </button>
            </div>
          </div>

          {/* Signup Button */}
          <button type="submit" className="signup-submit">
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="signup-text">
          Already have an account?
          <Link to="/login"> Login </Link>
        </p>

        {/* Back Home */}
        <button
          className="signup-back-home"
          type="button"
          onClick={() => navigate("/home")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Signup;
