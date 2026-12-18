import React, { use } from "react";
import BookCard from "../bookCard/BookCard";

const bookPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(bookPromise);
  return (
    <div>
      <h1 className="font-bold text-3xl text-center">Books</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
