import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookProvider";
import ListedCard from "../listedCard/ListedCard";

const WishListedBooks = ({ sortingType }) => {
  const { wistList } = useContext(BookContext);

  const [filterReadLists, setFilterReadLists] = useState(wistList);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "rating") {
        const sortedData = [...wistList].sort((a, b) => a.rating - b.rating);
        setFilterReadLists(sortedData);
        console.log("sorted data ", sortedData);
      } else if (sortingType === "pages") {
        const sortedBook = [...wistList].sort(
          (a, b) => a.totalPages - b.totalPages,
        );
        setFilterReadLists(sortedBook);
      }
    }
  }, [wistList,sortingType]);

  if (wistList.length === 0) {
    return (
      <>
        <div className="flex items-center justify-center bg-base-300 h-[50vh] ">
          <h1 className="text-3xl text-center font-bold' ">
            No wish list found
          </h1>
        </div>
      </>
    );
  }
  return (
    <div className="space-y-4">
      <h1>wish list hre ........</h1>
      <div>
        {filterReadLists.map((book, ind) => (
          <ListedCard key={ind} book={book}></ListedCard>
        ))}
      </div>
    </div>
  );
};

export default WishListedBooks;
