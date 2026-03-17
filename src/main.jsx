import './index.css'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import {createRoot} from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Counter from './Counter.jsx';
import TodoList from './TodoList';
import Products from './Products.jsx';
import ProductDetails from './ProductDetails.jsx';
import Recipes from './Recipes.jsx';
import RecipeDetails from './RecipeDetails.jsx';
import CounterUseReducer from './CounterUseReducer.jsx';
import TodoListUseReducer from './TodoListUseReducer.jsx';

const router = createBrowserRouter([
  {
    path:'/',
    element: <App></App>,
    children: [
      {
        path: '/counterusereducer',
        element: <CounterUseReducer></CounterUseReducer>
      },
      {
        path: '/todolistusereducer',
        element: <TodoListUseReducer></TodoListUseReducer>
      },
      {
        path: '/products',
        element: <Products></Products>
      },
      {
        path: '/productdetails/:id',
        element: <ProductDetails></ProductDetails>
      },
      {
        path: '/recipes',
        element: <Recipes></Recipes>,
        children: [
          {
            path: '/recipes/:id',
            element: <RecipeDetails></RecipeDetails>
          }
        ]
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(<RouterProvider router={router}/>)
