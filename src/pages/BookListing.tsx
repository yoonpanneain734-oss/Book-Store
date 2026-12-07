import { useState } from "react";
import type { BookListingProps } from "../types/Book";
import "./BookListing.css";

const BookListing = ({
  books,
  onAddToCart,
  onViewDetails,
}: BookListingProps) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const booksPerPage = 8;

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
  const startIndex = (page - 1) * booksPerPage;
  const displayBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage,
  );

  return (
    <div className="book-listing">
      <h1>Explore Our Books</h1>
      <p>Find your next favorite</p>

      <input
        type="text"
        className="search-box"
        placeholder="Search book or author..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <div className="book-list">
        {displayBooks.map((book) => (
          <div className="book-card" key={book.id}>
            <div className="book-image">
              <img src={book.image || "/no-image.png"} alt={book.title} />
            </div>

            <div className="book-info">
              <h3>{book.title}</h3>
              <p>By {book.author}</p>
              <h4>{book.price.toLocaleString()} MMK</h4>

              <button
                className="detail-btn"
                onClick={() => onViewDetails(book)}
              >
                View Details
              </button>

              <button className="cart-btn" onClick={() => onAddToCart(book)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {displayBooks.length === 0 && <p className="no-books">No books found.</p>}
      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>

          <span>
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BookListing;
