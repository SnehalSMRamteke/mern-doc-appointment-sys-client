import { useState } from "react";
import { loginUser, registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";

const LoginPage = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     if (!formData.email || !formData.password) {
       toast.error("Email and password are required");
      return;
    }
    console.log("Login Data: ", formData);
    const res = await loginUser(formData)
    if(res.data.success){
        toast.success(res.data.msg)
        localStorage.setItem('token',res.data.token)
        navigate('/dashboard')
    }else{
        toast.error(res.data.msg)
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center">
              <h4>Login</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                
                  {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email"  className="form-control" name="email" value={formData.email} onChange={handleChange} />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password *</label>
                  <input type="password" className="form-control" name="password" value={formData.password}
                    onChange={handleChange} required />
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
                 <div className="text-center mt-3">
                        <span className="text-muted">  Don’t have an account?  </span>
                    <Button variant="link" className="fw-semibold text-decoration-none" onClick={() => navigate('/register')} > Register </Button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

















// import axios from 'axios';
// import React, { useState } from 'react';
// import { Spinner, Card, Container, Row, Col } from 'react-bootstrap';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import { useNavigate } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';

// const Login = () => {

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [loading, setLoading] = useState(false);

//     const navigate = useNavigate();

//     async function LoginData(e) {
//         e.preventDefault();
//         try {
//             setLoading(true);

//            // const res = await axios.post('http://localhost:7000/api/user/login',{ email, password } );
//             const res = await loginUser(formData)

//             localStorage.setItem('token', res.data.token);
//             console.log("DATA" , res.data.success);

//             if (!res.data.success) {
//                 toast.error(res.data.msg);
//                 setEmail("")
//                 setPassword("")
//                 navigate('/');
//             }else{
                
//                 toast.success("Login successfull");
//                 navigate('/dashboard');
//             }
//         } catch (error) {
//             toast.error(
//                 error?.response?.data?.msg || error.message || "Something went wrong"
//             );
//         } finally {
//             setLoading(false);
//         }
//     }

//     return (
//         <>
//             <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
//                 <Row className="w-100 justify-content-center">
//                     <Col md={5} lg={4}>
//                         <Card className="shadow-lg border-0 rounded-4 p-4">
//                             <Card.Body>
//                                 <h3 className="text-center fw-bold mb-4">
//                                     Welcome Back
//                                 </h3>

//                                 <Form onSubmit={LoginData}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Email address</Form.Label>
//                                         <Form.Control
//                                             type="email"
//                                             placeholder="Enter email"
//                                             value={email}
//                                             onChange={(e) => setEmail(e.target.value)}
//                                             required
//                                         />
//                                     </Form.Group>

//                                     <Form.Group className="mb-4">
//                                         <Form.Label>Password</Form.Label>
//                                         <Form.Control
//                                             type="password"
//                                             placeholder="Enter password"
//                                             value={password}
//                                             onChange={(e) => setPassword(e.target.value)}
//                                             required
//                                         />
//                                     </Form.Group>

//                                     <Button
//                                         variant="primary"
//                                         type="submit"
//                                         className="w-100 py-2"
//                                         disabled={loading}
//                                     >
//                                         {loading ? <Spinner size="sm" /> : "Login"}
//                                     </Button>
//                                 </Form>

//                                 {/* 🔹 Register Link */}
//                                 <div className="text-center mt-3">
//                                     <span className="text-muted">
//                                         Don’t have an account?
//                                     </span>
//                                     <Button
//                                         variant="link"
//                                         className="fw-semibold text-decoration-none"
//                                         onClick={() => navigate('/register')}
//                                     >
//                                         Register
//                                     </Button>
//                                 </div>

//                             </Card.Body>
//                         </Card>
//                     </Col>
//                 </Row>
//             </Container>

//             <ToastContainer />
//         </>
//     );
// };

// export default Login;
