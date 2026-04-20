import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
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
import MyOrders from "./features/products/MyOrders.jsx";
import Login from "./component/Login.jsx";
import Signup from "./component/Signup.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element: <App></App>,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />
      },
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
        path: "/myorders",
        element: <MyOrders></MyOrders>
      },
      {
        path: "/recipes",
        element: <Recipes></Recipes>
      },
      {
        path: "/login",
        element: <Login></Login>
      },
      {
        path: "/signup",
        element: <Signup></Signup>
      }
    ],
  },
])

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </Provider>
);
