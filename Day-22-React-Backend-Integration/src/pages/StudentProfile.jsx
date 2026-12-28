import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudentById } from "../services/studentService";
import ApiStatus from "../components/ApiStatus";
import "./StudentProfile.css";

function StudentProfile() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        getStudentById(id, controller.signal)
            .then(setStudent)
            .catch(error => {
                if (error.name !== "AbortError") {
                    setError(error.message);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [id]);

    if (loading || error || !student) {
        return (
            <section className="profile-page">
                <ApiStatus
                    loading={loading}
                    error={
                        error ||
                        (!loading && !student
                            ? "Student not found"
                            : "")
                    }
                />

                <button
                    onClick={() =>
                        navigate("/students/list")
                    }
                >
                    Back to Student List
                </button>
            </section>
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
                    <strong>Email:</strong>
                    {" "}{student.email}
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
                    navigate(`/students/edit/${id}`)
                }
            >
                Edit Student
            </button>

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