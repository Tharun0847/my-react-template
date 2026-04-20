import { Link, Outlet, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext.jsx";

function App() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container-fluid p-0">
      {/* Modern Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand text-info fw-bold" to="/">
            Enterprise-React
          </Link>
          
          {/* gap-4 creates the spacing between items */}
          <div className="navbar-nav d-flex flex-row gap-4 align-items-center">
            <Link className="nav-link text-white" to='/counter'>Counter</Link>
            <Link className="nav-link text-white" to='/todolist'>Todolist</Link>
            <Link className="nav-link text-white" to='/likesdislikes'>Likes Dislikes</Link>
            <Link className="nav-link text-white" to='/comments'>Comments</Link>
            {user?.role === 'buyer' && (
              <Link className="btn btn-outline-info btn-sm ms-2 d-flex align-items-center gap-2" to='/myorders'>
                <i className="bi bi-cart3"></i>
                My Orders
              </Link>
            )}
            
            {!user ? (
              <>
                <Link className="nav-link text-white" to='/login'>Login</Link>
                <Link className="nav-link text-white" to='/signup'>Signup</Link>
              </>
            ) : (
              <>
                <span className="text-info me-2">Hi, {user.name}</span>
                <button 
                  className="btn btn-outline-danger btn-sm" 
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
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
