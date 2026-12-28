import {
    useParams,
    useNavigate
} from "react-router-dom";
import students from "../data/students";
import "./StudentProfile.css";

function StudentProfile() {
    const { id } = useParams();
    const navigate = useNavigate();

    const student = students.find(
        item => String(item.studentId) === id
    );

    if (!student) {
        return (
            <div className="profile-page">
                <h2>Student Not Found</h2>

                <p>
                    No student exists with ID: {id}
                </p>

                <button
                    onClick={() =>
                        navigate("/students/list")
                    }
                >
                    Back to Student List
                </button>
            </div>
        );
    }

    return (
        <section className="profile-page">
            <h1>Student Profile</h1>

            <div className="profile-details">
                <p>
                    <strong>Student ID:</strong>
                    {" "}{student.studentId}
                </p>

                <p>
                    <strong>Student Name:</strong>
                    {" "}{student.studentName}
                </p>

                <p>
                    <strong>Department:</strong>
                    {" "}{student.department}
                </p>

                <p>
                    <strong>Marks:</strong>
                    {" "}{student.marks}
                </p>

                <p>
                    <strong>Result:</strong>
                    {" "}
                    <span
                        className={
                            student.marks >= 40
                                ? "profile-pass"
                                : "profile-fail"
                        }
                    >
                        {student.marks >= 40
                            ? "PASS"
                            : "FAIL"}
                    </span>
                </p>
            </div>

            <button
                onClick={() =>
                    navigate("/students/list")
                }
            >
                Back to Student List
            </button>

            <button
                onClick={() =>
                    navigate("/students")
                }
            >
                Dashboard
            </button>
        </section>
    );
}

export default StudentProfile;