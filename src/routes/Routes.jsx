import { createBrowserRouter } from "react-router"
import MainLayout from "../LayOut/MainLayout"
import Books from "../pages/Books/Books"
import Home from "../pages/Homepage/Home"
import ErrorPage from "../components/ErrorPage/ErrorPage"
import BooksDetails from "../pages/BooksDetails/BooksDetails"

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "/books",
          element: <Books />
        },
        {
          path: '/bookDetails/:bookId',
          loader: () => fetch('/booksData.json'),
          element: <BooksDetails />,
        },
      ],
      errorElement: <ErrorPage />
    }
  ]
)