import { BookOpen, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <div className="footer-logo">
            <BookOpen size={28} />
            <h2>Book Store</h2>
          </div>

          <p>
            Discover your next great read. Explore a world of stories,
            knowledge, and imagination with Book Store.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/home">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <Mail size={17} />
            bookstore@example.com
          </p>

          <p>
            <Phone size={17} />
            +95 9 123 456 789
          </p>

          <p>
            <MapPin size={17} />
            Yangon, Myanmar
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Book Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
