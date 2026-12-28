import StudentRegistrationForm from "../components/StudentRegistrationForm";
import StudentList from "../components/StudentList";
import useAuth from "../context/useAuth";
import "./Student.css";

function Student() {
    const { user } = useAuth();

    return (
        <section className="student-page">
            <div className="student-dashboard-banner">
                <h1>Student Dashboard</h1>

                <p>
                    Welcome, {user.username}
                </p>

                <p>Role: {user.role}</p>

                <p>
                    You have successfully accessed
                    a protected route.
                </p>
            </div>

            <StudentRegistrationForm />

            <StudentList />
        </section>
    );
}

export default Student;