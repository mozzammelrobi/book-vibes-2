import React from "react";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  const { bookId, bookName, author, image, category, rating, tags } = book;

  return (
    <Link
      to={`/bookDetails/${bookId}`}
      className="border border-gray-200 rounded-2xl p-5 space-y-4"
    >
      {/* Book Image */}
      <div className="bg-[#F3F3F3] rounded-xl h-[200px] flex items-center justify-center p-5">
        <img src={image} alt={bookName} className="h-full object-contain" />
      </div>

      {/* Tags */}
      <div className="flex gap-3">
        {tags?.map((tag, index) => (
          <span
            key={index}
            className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Book Information */}
      <div>
        <h2 className="text-xl font-bold font-serif">{bookName}</h2>

        <p className="text-gray-600 mt-2">By : {author}</p>
      </div>

      <div className="border-t border-dashed border-gray-300"></div>

      {/* Category and Rating */}
      <div className="flex justify-between items-center">
        <span>{category}</span>

        <div className="flex items-center gap-2">
          <span>{rating}</span>
          <span className="text-xl">☆</span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
