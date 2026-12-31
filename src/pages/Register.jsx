import React, { useState } from "react";
import API from "../services/api";

function Register() {

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        password: "",
        confirm_password: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        try {

            const response = await API.post(
                "register/",
                formData
            );

            setMessage(response.data.message);

            setFormData({
                first_name: "",
                last_name: "",
                username: "",
                email: "",
                password: "",
                confirm_password: ""
            });

        } catch (err) {

            setError(
                JSON.stringify(err.response?.data || "Registration Failed")
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Create Account
                        </h2>

                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="first_name"
                                placeholder="First Name"
                                className="form-control mb-3"
                                value={formData.first_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="last_name"
                                placeholder="Last Name"
                                className="form-control mb-3"
                                value={formData.last_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                className="form-control mb-3"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                className="form-control mb-3"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                className="form-control mb-3"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="password"
                                name="confirm_password"
                                placeholder="Confirm Password"
                                className="form-control mb-3"
                                value={formData.confirm_password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Register
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;