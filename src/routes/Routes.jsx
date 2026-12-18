import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import BookDetails from "../pages/BookDetails";
import SelectedBooks from "../pages/SelectedBooks";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path:'bookDetails/:id',
        loader: () => fetch('/booksData.json') ,
        element: <BookDetails />
      },
      {
        path:'books',
        element:<SelectedBooks />
      }
    ],
  },
]);
