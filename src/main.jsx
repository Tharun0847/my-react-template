import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./index.css";
import './App.css';
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import Counter from "./features/counter/Counter.jsx";
import Todolist from "./features/todolist/Todolist.jsx";
import Likesdislikes from "./features/likesdislikes/Likesdislikes.jsx";
import Comments from "./features/comments/Comments.jsx";
import Products from "./features/products/Products.jsx";
import Recipes from "./features/recipes/Recipes.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element: <App></App>,
    children: [
      {
        path: "/counter",
        element: <Counter></Counter>
      },
      {
        path: "/todolist",
        element: <Todolist></Todolist>
      },
      {
        path: "/likesdislikes",
        element: <Likesdislikes></Likesdislikes>
      },
      {
        path: "/comments",
        element: <Comments></Comments>
      },
      {
        path: "/products",
        element: <Products></Products>
      },
      {
        path: "/recipes",
        element: <Recipes></Recipes>
      }
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router}></RouterProvider>
  </Provider>
);