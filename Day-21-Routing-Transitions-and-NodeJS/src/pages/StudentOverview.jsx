import { useNavigate } from "react-router-dom";
import students from "../data/students";
import "./StudentOverview.css";

function StudentOverview() {
    const navigate = useNavigate();

    const totalStudents = students.length;

    const departments = new Set(
        students.map(student => student.department)
    ).size;

    const averageMarks = totalStudents
        ? students.reduce(
            (sum, student) => sum + student.marks,
            0
        ) / totalStudents
        : 0;

    const passedStudents = students.filter(
        student => student.marks >= 40
    ).length;

    return (
        <section className="overview-page">
            <h2>Dashboard Overview</h2>

            <div className="overview-grid">
                <div className="overview-card">
                    <h3>Total Students</h3>
                    <h1>{totalStudents}</h1>
                </div>

                <div className="overview-card">
                    <h3>Departments</h3>
                    <h1>{departments}</h1>
                </div>

                <div className="overview-card">
                    <h3>Average Marks</h3>
                    <h1>{averageMarks.toFixed(1)}</h1>
                </div>

                <div className="overview-card">
                    <h3>Passed Students</h3>
                    <h1>{passedStudents}</h1>
                </div>
            </div>

            <div className="overview-buttons">
                <button
                    onClick={() =>
                        navigate("/students/list")
                    }
                >
                    View Student Records
                </button>

                <button
                    onClick={() =>
                        navigate("/students/register")
                    }
                >
                    Register Student
                </button>
            </div>
        </section>
    );
}

export default StudentOverview;