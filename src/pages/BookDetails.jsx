import React, { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../context/BookProvider";

const BookDetails = () => {
  const books = useLoaderData();
  const { id } = useParams();

  const detailsBook = books.find((book) => book.bookId === Number(id));

  if (!detailsBook) {
    return <h2 className="text-center text-2xl py-20">Book not found!</h2>;
  }

  const {
    bookName,
    author,
    image,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = detailsBook;

  const { handleReadList, handleWishlist } = useContext(BookContext);
  console.log();

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        {/* Book Image */}
        <div className="bg-[#F3F3F3] rounded-2xl flex items-center justify-center p-10 min-h-100 md:min-h-137.5">
          <img
            src={image}
            alt={bookName}
            className="max-h-120 w-full object-contain"
          />
        </div>

        {/* Book Information */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold font-serif mb-3">
            {bookName}
          </h1>

          <p className="text-gray-600 mb-5">By : {author}</p>

          <div className="border-t border-gray-200 py-3">{category}</div>

          <div className="border-t border-gray-200 py-5">
            <p className="text-gray-600 leading-7">
              <span className="font-bold text-black">Review : </span>
              {review}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-bold">Tag</span>

            {tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-green-50 text-green-600 px-4 py-1 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="border-t border-gray-200 mb-5"></div>

          {/* Book Details */}
          <div className="space-y-4 text-sm">
            <div className="flex gap-3">
              <span className="text-gray-500 w-36">Number of Pages:</span>
              <span className="font-bold">{totalPages}</span>
            </div>

            <div className="flex gap-3">
              <span className="text-gray-500 w-36">Publisher:</span>
              <span className="font-bold">{publisher}</span>
            </div>

            <div className="flex gap-3">
              <span className="text-gray-500 w-36">Year of Publishing:</span>
              <span className="font-bold">{yearOfPublishing}</span>
            </div>

            <div className="flex gap-3">
              <span className="text-gray-500 w-36">Rating:</span>
              <span className="font-bold">{rating}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-7">
            <button
              onClick={() => handleReadList(detailsBook)}
              className="border border-gray-300 hover:bg-gray-100 px-7 py-3 rounded-lg font-bold"
            >
              Read
            </button>

            <button
              onClick={() => handleWishlist(detailsBook)}
              className="bg-[#59C3D0] hover:bg-[#42AEBB] text-white px-7 py-3 rounded-lg font-bold"
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
