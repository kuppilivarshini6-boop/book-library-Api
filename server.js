const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// Book data
let books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "Atomic Habits", author: "James Clear" }
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// GET single book
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});

// POST add new book
app.post("/books", (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT update book
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json({
    message: "Book updated successfully",
    book
  });
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const bookIndex = books.findIndex(b => b.id == req.params.id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  books.splice(bookIndex, 1);

  res.json({ message: "Book deleted successfully" });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
