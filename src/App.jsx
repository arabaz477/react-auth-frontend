import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <BrowserRouter>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

                <Link className="navbar-brand" to="/">
                    My Application
                </Link>

                <div className="ms-auto">

                    <Link className="btn btn-outline-light me-2" to="/login">
                        Login
                    </Link>

                    <Link className="btn btn-primary" to="/register">
                        Register
                    </Link>

                </div>

            </nav>

            <Routes>

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                {/* Protected Routes */}

                <Route element={<ProtectedRoute />}>

                    <Route path="/home" element={<Home />} />

                </Route>

            </Routes>

        </BrowserRouter>
    );



    
}

export default App;