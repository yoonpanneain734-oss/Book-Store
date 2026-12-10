import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import BookListing from "./pages/BookListing";
import BookDetail from "./pages/BookDetails";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";

import type { Book } from "./types/Book";

export interface CartItem extends Book {
  quantity: number;
}

interface BookDetailPageProps {
  books: Book[];
  booksLoading: boolean;
  onAddToCart: (book: Book) => void;
}

function BookDetailPage({
  books,
  booksLoading,
  onAddToCart,
}: BookDetailPageProps) {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [detailLoading, setDetailLoading] = useState(true);

  useEffect(() => {
    if (booksLoading) return;
    const book = books.find((item) => item.key.split("/").pop() === bookId);

    if (!book) {
      setSelectedBook(null);
      setDetailLoading(false);
      return;
    }

    const fetchBookDetails = async () => {
      setDetailLoading(true);

      try {
        const response = await fetch(`https://openlibrary.org${book.key}.json`);

        if (!response.ok) {
          throw new Error("Failed to fetch book details");
        }

        const data = await response.json();

        const description =
          typeof data.description === "string"
            ? data.description
            : data.description?.value || "No description available.";

        setSelectedBook({
          ...book,
          description,
        });
      } catch (error) {
        console.log("Details Error:", error);
        setSelectedBook(book);
      } finally {
        setDetailLoading(false);
      }
    };

    fetchBookDetails();
  }, [bookId, books, booksLoading]);

  if (booksLoading || detailLoading) {
    return <p>Loading book details...</p>;
  }

  if (!selectedBook) {
    return (
      <div className="book-detail-page">
        <h2>Book not found!</h2>

        <button className="back-btn" onClick={() => navigate("/books")}>
          Back to Books
        </button>
      </div>
    );
  }

  return (
    <BookDetail
      book={selectedBook}
      onAddToCart={onAddToCart}
      onBack={() => navigate("/books")}
    />
  );
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          "https://openlibrary.org/search.json?q=fiction&limit=20&fields=key,title,author_name,cover_i",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        const bookData: Book[] = data.docs.map((book: any, index: number) => ({
          id: index + 1,
          key: book.key,
          title: book.title,
          author: book.author_name?.[0] || "Unknown Author",
          description: "No description available.",
          price: 15000 + index * 1000,
          image: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : "",
        }));

        setBooks(bookData);
      } catch (error) {
        console.log("API Error:", error);
        setError("Unable to load books. Please try again.");
      } finally {
        setBooksLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const viewDetails = (book: Book) => {
    const bookId = book.key.split("/").pop();
    navigate(`/books/${bookId}`);
  };

  const addToCart = (book: Book) => {
    setCartItems((prevCart) => {
      const existingBook = prevCart.find((item) => item.id === book.id);

      if (existingBook) {
        return prevCart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevCart, { ...book, quantity: 1 }];
    });
    alert(`${book.title} added to cart!`);
  };

  const updateQuantity = (id: number, change: number) => {
    setCartItems((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const bookListing = error ? (
    <p className="no-books">{error}</p>
  ) : (
    <BookListing
      books={books}
      onAddToCart={addToCart}
      onViewDetails={viewDetails}
    />
  );

  return (
    <div className="app-layout">
      <Navbar cartCount={0} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home books={books} />} />
          <Route path="/home" element={<Home books={books} />} />
          <Route path="/books" element={bookListing} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/books/:bookId"
            element={
              <BookDetailPage
                books={books}
                booksLoading={booksLoading}
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
