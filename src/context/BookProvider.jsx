import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [readList, setReadList] = useState([]);
  const [wistList, setWishList] =useState([])

  const handleReadList = (detailsBook) => {
    const isExist = readList.find((book) => book.bookId === detailsBook.bookId);
    if (isExist) {
      toast.error(`${detailsBook.bookName} already exist`);
      return;
    } else {
      const readCollection = [...readList, detailsBook];
      setReadList(readCollection);
      toast.success(`${detailsBook.bookName} added to the read list`);
    }
  };

  const handleWishlist =  (detailsBook) => {
     const isExist = wistList.find((book) => book.bookId === detailsBook.bookId);
     const existInRead = readList.find(book => book.bookId === detailsBook.bookId)
     if(existInRead){
        toast.error('exist in read list ')
        return
     }
    if (isExist) {
      toast.error(`${detailsBook.bookName} already exist`);
      return;
    } else {
      const readCollection = [...wistList, detailsBook];
      setWishList(readCollection);
      toast.success(`${detailsBook.bookName} added to the read list`);
    }


  }
  const data = {
    handleReadList,
    handleWishlist ,
    readList,
    setReadList,
    wistList
  };
  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
