import { useState, type FormEvent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
} from "lucide-react";
import "./Navbar.css";

interface NavbarProps {
  cartCount: number;
}

const Navbar = ({ cartCount }: NavbarProps) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const searchTerm = searchValue.trim();
    if (!searchTerm) return;
    navigate(`/books?search=${encodeURIComponent(searchTerm)}`);
    setShowSearch(false);
    setSearchValue("");
    closeMenu();
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <BookOpen size={30} />
        <h2>Book Store</h2>
      </div>

      {/* Navigation Menu */}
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

      {/* Right Side */}
      <div className="navbar-right">
        {/* Search Section */}
        <div className={`search-wrapper ${showSearch ? "active" : ""}`}>
          <button
            className="icon-btn"
            type="button"
            aria-label="Search books"
            onClick={() => setShowSearch(!showSearch)}
          >
            {showSearch ? <X size={25} /> : <Search size={25} />}
          </button>

          {showSearch && (
            <form className="navbar-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search book name..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                autoFocus
              />

              <button type="submit" aria-label="Submit search">
                <Search size={20} />
              </button>
            </form>
          )}
        </div>

        {/* Shopping Cart */}
        <button
          type="button"
          className="cart-icon-btn"
          aria-label="Shopping Cart"
          onClick={() => {
            navigate("/cart");
            closeMenu();
          }}
        >
          <ShoppingCart size={25} />

          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>

        {/* Login */}
        <button
          className="login-btn"
          type="button"
          onClick={() => navigate("/login")}
        >
          <UserRound size={18} />
          <span>Login</span>
        </button>

        {/* Mobile Menu */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          type="button"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
