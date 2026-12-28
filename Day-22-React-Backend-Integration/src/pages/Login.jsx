import { useState } from "react";
import {
    useNavigate,
    useLocation,
    Navigate
} from "react-router-dom";
import useAuth from "../context/useAuth";
import "./Login.css";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login, isAuthenticated } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const destination =
        location.state?.from?.pathname || "/students";

    if (isAuthenticated) {
        return <Navigate to={destination} replace />;
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!username.trim() || !password.trim()) {
            setError("Enter username and password");
            return;
        }

        const success = login(username, password);

        if (success) {
            setError("");
            navigate(destination, { replace: true });
        } else {
            setError("Invalid username or password");
        }
    }

    return (
        <section className="login-page">
            <h1>Student Login</h1>

            {location.state?.from && (
                <p className="login-warning">
                    Please log in to access the
                    Student Dashboard.
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <label htmlFor="username">
                    Username
                </label>

                <input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={event =>
                        setUsername(event.target.value)
                    }
                />

                <label htmlFor="password">
                    Password
                </label>

                <input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={event =>
                        setPassword(event.target.value)
                    }
                />

                {error && (
                    <p className="login-error">
                        {error}
                    </p>
                )}

                <button type="submit">
                    Login
                </button>
            </form>

            <div className="demo-credentials">
                <h3>Demo Credentials</h3>

                <p>Username: student</p>

                <p>Password: student123</p>
            </div>
        </section>
    );
}

export default Login;