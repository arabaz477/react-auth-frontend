import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Home() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {

        try {

            const response = await API.get("profile/");
            console.log("Profile API Response:", response.data);

            setUser(response.data.user);

        } catch (error) {

            localStorage.removeItem("access");
            localStorage.removeItem("refresh");

            navigate("/login");

        } finally {

            setLoading(false);

        }
    };

    const handleLogout = async () => {

        try {

            const refresh = localStorage.getItem("refresh");

            await API.post("logout/", { refresh });

        } catch (error) {

            console.log("Logout API error:", error);

        } finally {

            localStorage.removeItem("access");
            localStorage.removeItem("refresh");

            navigate("/login");

        }
    };

    if (loading) {
        return <h3 className="text-center mt-5">Loading...</h3>;
    }

    if (!user) {
        return null;
    }

    return (

        <div className="container mt-5">

    <div className="card shadow-lg border-0">

        <div className="card-header bg-dark text-white p-3 d-flex justify-content-between align-items-center">

            <h3 className="mb-0">User Dashboard</h3>

            <button
                className="btn btn-danger"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>

        <div className="card-body p-4">

            <h3 className="text-success mb-2">
                Welcome, {user.first_name}!
            </h3>

            <p className="text-muted">
                You have successfully logged in.
            </p>

            <hr />

            <h5 className="mb-3">User Information</h5>

            <div className="table-responsive">

                <table className="table table-bordered table-striped table-hover align-middle">

                    <thead className="table-dark">
                        <tr>
                            <th>Field</th>
                            <th>Information</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr>
                            <th>User ID</th>
                            <td>{user.id}</td>
                        </tr>

                        <tr>
                            <th>Username</th>
                            <td>{user.username}</td>
                        </tr>

                        <tr>
                            <th>First Name</th>
                            <td>{user.first_name}</td>
                        </tr>

                        <tr>
                            <th>Last Name</th>
                            <td>{user.last_name}</td>
                        </tr>

                        <tr>
                            <th>Email</th>
                            <td>{user.email}</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

        <div className="card-footer text-muted text-center">
            User Management System | Dashboard
        </div>

    </div>

</div>

    );
}

export default Home;