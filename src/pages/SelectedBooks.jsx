import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadListedBooks from "../components/selectedBooks/ReadListedBooks";
import WishListedBooks from "../components/selectedBooks/WishListedBooks";
import { useContext, useState } from "react";
import { BookContext } from "../context/BookProvider";

const SelectedBooks = () => {
  const [sortingType, setSortingType] = useState("");
  console.log(sortingType);

  return (
    <div>
      <h3 className="text-2xl font-semibold bg-gray-200 py-5 text-center mb-8">
        Books
      </h3>

      {/* drop down button */}
      <div className="flex justify-center mb-12.5">
        <div className="dropdown dropdown-center">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 bg-green-500 text-white"
          >
            Sort By ⬇️
          </div>
          <ul
            tabIndex={-1}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a onClick={() => setSortingType("rating")}>Rating</a>
            </li>
            <li>
              <a onClick={() => setSortingType("pages")}>Number Of pages</a>
            </li>
          </ul>
        </div>
        <div></div>
      </div>

      <div>
        {/* tabs here  */}
        <Tabs>
          <TabList>
            <Tab>Read Listed Books</Tab>
            <Tab>Wishlists Listed books</Tab>
          </TabList>

          <TabPanel>
            <ReadListedBooks sortingType={sortingType} />
          </TabPanel>
          <TabPanel>
            <WishListedBooks sortingType={sortingType} />
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};

export default SelectedBooks;
