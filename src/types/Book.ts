export interface Book {
  id: number
  key: string
  title: string
  author: string
  description: string
  price: number
  image: string
}

export interface BookListingProps {
  books: Book[]
  onAddToCart: (book: Book) => void
  onViewDetails: (book: Book) => void
}

export interface BookDetailProps {
  book: Book
  onAddToCart: (book: Book) => void
  onBack: () => void
}

export interface CartItem extends Book {
  quantity: number;
}