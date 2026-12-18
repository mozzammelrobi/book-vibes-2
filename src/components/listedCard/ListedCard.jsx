import React from "react";
import { Link } from "react-router";

const ListedCard = ({ book }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    tags,
    yearOfPublishing,
    publisher,
    totalPages,
    category,
    rating,
  } = book;
  return (
    <div className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row gap-5">
      {/* Book Image */}
      <div className="bg-[#F3F3F3] rounded-xl p-5 flex items-center justify-center md:w-[185px] md:min-w-[185px] h-[200px]">
        <img
          src={image}
          alt={bookName}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Book Information */}
      <div className="flex-1 space-y-4">
        <h2 className="text-xl font-bold font-serif">{bookName}</h2>

        <p className="text-gray-600">By : {author}</p>

        {/* Tags and Publishing Year */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-sm">Tag</span>

          {tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}

          <span className="text-gray-500 text-sm">
            📍 Year of Publishing: {yearOfPublishing}
          </span>
        </div>

        {/* Publisher and Pages */}
        <div className="flex flex-wrap gap-5 text-gray-500 text-sm">
          <span>♧ Publisher: {publisher}</span>
          <span>▤ Page {totalPages}</span>
        </div>

        <div className="border-t border-gray-200"></div>

        {/* Category, Rating and Button */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-blue-100 text-blue-500 px-4 py-2 rounded-full text-sm">
            Category: {category}
          </span>

          <span className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full text-sm">
            Rating: {rating}
          </span>

          <Link
            to={`/bookDetails/${bookId}`}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-semibold"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListedCard;
