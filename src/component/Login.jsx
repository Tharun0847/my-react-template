import { useFormik } from "formik";
import { useNavigate, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useLoginMutation } from "../services/authApi";

function Login() {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [LoginFn] = useLoginMutation();

    let lform = useFormik({
            initialValues: {
                email: '',
                password: '',
            },
            onSubmit: (values) => {
                console.log(values);
                LoginFn(values).then((response) => {
                    if (response.data) {
                        // Success: save user to context and navigate
                        login(response.data); 
                        navigate('/products');
                    } else if (response.error) {
                        console.error("Login failed:", response.error);
                        alert("Login failed: " + (response.error.data?.msg || "Invalid credentials"));
                    }
                })
            },
        })
  return (
    <div className="container mt-5">
        <div className="card p-4 shadow-sm mx-auto" style={{maxWidth: '400px'}}>
            <h1 className="text-center mb-4 text-primary fw-bold">Login</h1>
            <form onSubmit={lform.handleSubmit}>
                <div className="mb-3">
                    <label className="form-label fw-bold">Email</label>
                    <input type="email" className="form-control" {...lform.getFieldProps("email")} required />
                </div>
                <div className="mb-4">
                    <label className="form-label fw-bold">Password</label>
                    <input type="password" className="form-control" {...lform.getFieldProps("password")} required />
                </div>
                <button type="submit" className="btn btn-primary w-100 shadow-sm mb-3">Login</button>
                <div className="text-center">
                    <p className="small text-muted mb-0">Don't have an account? <Link to="/signup">Signup</Link></p>
                </div>
            </form>
        </div>
    </div>
  );
}

export default Login;