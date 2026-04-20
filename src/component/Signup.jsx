import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useSignupMutation } from "../services/authApi";

function Signup() {
    const navigate = useNavigate();
    const [SignupFn] = useSignupMutation();

    let sform = useFormik({
            initialValues: {
                name: '',
                email: '',
                password: '',
                role: '',
            },
            onSubmit: (values) => {
                console.log(values);
                SignupFn(values).then((response) => {
                    if (response.data) {
                        console.log("Signup successful", response.data);
                        navigate('/login');
                    } else if (response.error) {
                        console.error("Signup failed", response.error);
                        alert("Signup failed: " + (response.error.data?.msg || "Server error"));
                    }
                })
            },
        })
  return (
    <div className="container mt-5">
        <div className="card p-4 shadow-sm mx-auto" style={{maxWidth: '400px'}}>
            <h1 className="text-center mb-4">Signup</h1>
            <form onSubmit={sform.handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" {...sform.getFieldProps("name")} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" {...sform.getFieldProps("email")} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" {...sform.getFieldProps("password")} required />
                </div>
                <div className="mb-3">
                    <label className="form-label d-block">Register as:</label>
                    <div className="form-check form-check-inline">
                        <input 
                            className="form-check-input" 
                            type="radio" 
                            name="role" 
                            value="buyer" 
                            onChange={sform.handleChange} 
                            onBlur={sform.handleBlur}
                            checked={sform.values.role === 'buyer'} 
                        />
                        <label className="form-check-label">Buyer</label>
                    </div>
                    <div className="form-check form-check-inline">
                        <input 
                            className="form-check-input" 
                            type="radio" 
                            name="role" 
                            value="vendor" 
                            onChange={sform.handleChange} 
                            onBlur={sform.handleBlur}
                            checked={sform.values.role === 'vendor'} 
                        />
                        <label className="form-check-label">Vendor</label>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-3">Sign Up</button>
            </form>
        </div>
    </div>
  );
}

export default Signup;