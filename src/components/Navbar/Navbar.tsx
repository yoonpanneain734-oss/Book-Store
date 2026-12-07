import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { BookOpen, Heart, Search, ShoppingCart, UserRound } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div
        className="navbar-logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        <BookOpen size={30} />
        <h2>Book Store</h2>
      </div>

      <ul className="navbar-menu">
        <li>
          <NavLink to="/home" end>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/books">Books</NavLink>
        </li>

        <li>
          <NavLink to="/about">About Us</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact Us</NavLink>
        </li>
      </ul>

      <div className="navbar-right">
        <Search />
        <Heart />
        <ShoppingCart />

        <button className="login-btn">
          <UserRound />
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
