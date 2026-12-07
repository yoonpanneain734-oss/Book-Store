import { useNavigate } from "react-router-dom";
import type { Book } from "../types/Book";
import "./Home.css";
import booksImage from "../assets/Books.jpg";

interface HomeProps {
  books: Book[];
}

const Home = ({ books }: HomeProps) => {
  const navigate = useNavigate();
  const featuredBooks = books.slice(0, 4);

  return (
    <div className="home-page">
      {/*Hreo Section*/}
      <section className="home-hero">
        <div className="hero-content">
          <p className="hero-subtitle">Welcome To Book Store</p>
          <h1>
            Discover Your Next
            <br />
            <span>Great Read</span>
          </h1>
          <p className="hero-description">
            Explore a world of stories, knowledge, and inspiration. Find your
            favorite books and enjoy every page.
          </p>

          <button className="hero-btn" onClick={() => navigate("/books")}>
            Explore Books
          </button>
        </div>

        <div className="hero-image">
          <img src={booksImage} alt="Bookshelf" />
        </div>
      </section>
      {/*Feature Book*/}
      <section className="featured-section">
        <div className="section-heading">
          <p>Our Collection</p>
          <h2>Featured Books</h2>
          <span>Discover some of our selected books.</span>
        </div>

        <div className="featured-books">
          {featuredBooks.map((book) => (
            <div className="featured-card" key={book.id}>
              <div className="featured-image">
                {book.image ? (
                  <img src={book.image} alt={book.title} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
              </div>

              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <span>{book.price.toLocaleString()}MMK</span>
            </div>
          ))}
        </div>

        <button className="view-all-btn" onClick={() => navigate("/books")}>
          View All Books
        </button>
      </section>

      {/* About Section */}
      <section className="home-about">
        <div>
          <p className="about-subtitle">About Our Store</p>
          <h3>
            A Place is a place where readers can discover interesting books,
            expore new stories, and find inspiration through reading.
          </h3>

          <button className="about-btn" onClick={() => navigate("/books")}>
            Start Exploring
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
