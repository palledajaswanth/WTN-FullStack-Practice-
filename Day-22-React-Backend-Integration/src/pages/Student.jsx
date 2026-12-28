import { NavLink, Outlet } from "react-router-dom";
import useAuth from "../context/useAuth";
import "./Student.css";

function Student() {
    const { user } = useAuth();

    return (
        <section className="student-page">
            <div className="student-dashboard-banner">
                <h1>Student Dashboard</h1>

                <p>Welcome, {user.username}</p>

                <p>Role: {user.role}</p>
            </div>

            <nav className="student-navigation">
                <NavLink to="/students" end>
                    Overview
                </NavLink>

                <NavLink to="/students/list">
                    Student List
                </NavLink>

                <NavLink to="/students/register">
                    Register Student
                </NavLink>
            </nav>

            <div className="student-content">
                <Outlet />
            </div>
        </section>
    );
}

export default Student;