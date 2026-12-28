import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import "./Navbar.css";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <nav className="navbar">
            <div className="nav-links">
                <NavLink to="/" end>
                    Home
                </NavLink>

                <NavLink to="/students">
                    Students
                </NavLink>

                <NavLink to="/courses">
                    Courses
                </NavLink>

                <NavLink to="/about">
                    About
                </NavLink>

                <NavLink to="/practice">
                    Practice
                </NavLink>
            </div>

            <div className="nav-auth">
                {isAuthenticated ? (
                    <>
                        <span>Welcome, {user.username}</span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <NavLink to="/login">
                        Login
                    </NavLink>
                )}
            </div>
        </nav>
    );
}

export default Navbar;