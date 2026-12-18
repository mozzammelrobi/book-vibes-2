import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookProvider";
import ListedCard from "../listedCard/ListedCard";

const ReadListedBooks = ({ sortingType }) => {
  const { readList } = useContext(BookContext);
  const [filterReadLists, setFilterReadLists] = useState(readList);

 useEffect(() => {
    if (sortingType) {
      if (sortingType === "rating") {
        const sortedData = [...readList].sort(
          (a, b) => a.rating - b.rating,
        );
        setFilterReadLists(sortedData);
        console.log("sorted data ", sortedData);
      } else if(sortingType === 'pages'){
        const sortedBook = [...readList].sort((a,b)=> a.totalPages - b.totalPages)
        setFilterReadLists(sortedBook)
      }
    }
  }, [sortingType]);

  if (filterReadLists.length === 0) {
    return (
      <>
        <div className="flex items-center justify-center bg-base-300 h-[50vh] ">
          <h1 className="text-3xl text-center font-bold' ">
            No Read list found
          </h1>
        </div>
      </>
    );
  }
  return (
    <div className="space-y-4">
      {filterReadLists.map((book, ind) => (
        <ListedCard key={ind} book={book}></ListedCard>
      ))}
    </div>
  );
};

export default ReadListedBooks;
