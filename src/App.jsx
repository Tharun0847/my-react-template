import { Link, Outlet } from "react-router-dom";

function App() {
  return (
    <div className="container-fluid p-0">
      {/* Modern Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand text-info fw-bold" to="/">
            Enterprise-React
          </Link>
          
          {/* gap-4 creates the spacing between items */}
          <div className="navbar-nav d-flex flex-row gap-4">
            <Link className="nav-link text-white" to='/counter'>Counter</Link>
            <Link className="nav-link text-white" to='/todolist'>Todolist</Link>
            <Link className="nav-link text-white" to='/likesdislikes'>Likes Dislikes</Link>
            <Link className="nav-link text-white" to='/comments'>Comments</Link>
            <Link className="nav-link text-white" to='/products'>Products</Link>
            <Link className="nav-link text-white" to='/recipes'>Recipes</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-6 text-primary fw-bold">
            Enterprise Application Development
          </h1>
          <p className="text-muted">Building robust React applications with Redux Toolkit and RTK Query</p>
        </div>

        {/* Main Content Area */}
        <div className="p-4 border rounded shadow-sm bg-white">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default App;