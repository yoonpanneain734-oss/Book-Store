import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Heart,
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
} from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="navbar">
      <div
        className="navbar-logo"
        onClick={() => {
          navigate("/");
          closeMenu();
        }}
      >
        <BookOpen size={30} />
        <h2>Book Store</h2>
      </div>

      <ul className={`navbar-menu ${menuOpen ? "show" : ""}`}>
        <li>
          <NavLink to="/home" onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/books" onClick={closeMenu}>
            Books
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact Us
          </NavLink>
        </li>
      </ul>

      <div className="navbar-right">
        <Search />
        <Heart />
        <ShoppingCart />

        <button className="login-btn">
          <UserRound size={18} />
          <span>Sign In</span>
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
