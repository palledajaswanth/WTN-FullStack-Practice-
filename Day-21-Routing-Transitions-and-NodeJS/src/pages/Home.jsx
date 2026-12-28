import { Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import "./Home.css";

function Home() {
    const { user } = useAuth();

    return (
        <section className="home-page">
            <div className="home-banner">
                <h1>
                    Welcome to Student Management System
                </h1>

                <p>
                    Manage student records, courses and
                    academic information in one place.
                </p>

                {user && (
                    <h3>Welcome, {user.username}!</h3>
                )}
            </div>

            <div className="home-grid">
                <div className="home-card">
                    <h2>Student Dashboard</h2>

                    <p>
                        Register students and view
                        student information.
                    </p>

                    <Link to="/students">
                        View Students
                    </Link>
                </div>

                <div className="home-card">
                    <h2>Course Management</h2>

                    <p>
                        Explore available courses and
                        department information.
                    </p>

                    <Link to="/courses">
                        View Courses
                    </Link>
                </div>

                <div className="home-card">
                    <h2>React Practice</h2>

                    <p>
                        Explore previously implemented
                        React concepts.
                    </p>

                    <Link to="/practice">
                        View Exercises
                    </Link>
                </div>

                <div className="home-card">
                    <h2>About Application</h2>

                    <p>
                        Learn about the Student
                        Management System.
                    </p>

                    <Link to="/about">
                        Learn More
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Home;