import type { BookDetailProps } from "../types/Book";
import "./BookDetails.css";

const BookDetail = ({ book, onAddToCart, onBack }: BookDetailProps) => {
  return (
    <div className="book-detail-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Books
      </button>

      <div className="book-detail">
        <div className="detail-image">
          <img src={book.image || "/no-image.png"} alt={book.title} />
        </div>

        <div className="detail-info">
          <h1>{book.title}</h1>

          <p className="detail-author">By {book.author}</p>

          <div className="detail-description">
            <h3>Description</h3>
            <p>{book.description}</p>
          </div>

          <h2 className="detail-price">{book.price.toLocaleString()} MMK</h2>

          <button className="detail-cart-btn" onClick={() => onAddToCart(book)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
