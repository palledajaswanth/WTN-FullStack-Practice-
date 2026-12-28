import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getStudentById,
    addStudent,
    updateStudent
} from "../services/studentService";

import ApiStatus from "../components/ApiStatus";
import "./StudentForm.css";

const initialStudent = {
    studentId: "",
    studentName: "",
    department: "",
    email: "",
    marks: ""
};

function StudentForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);

    const [student, setStudent] = useState(initialStudent);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [loadError, setLoadError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!id) {
            return;
        }

        const controller = new AbortController();

        getStudentById(id, controller.signal)
            .then(data => {
                setStudent({
                    studentId: data.studentId,
                    studentName: data.studentName,
                    department: data.department,
                    email: data.email ?? "",
                    marks: data.marks
                });
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    setLoadError(error.message);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [id]);

    function handleChange(event) {
        const { name, value } = event.target;

        setStudent(previous => ({
            ...previous,
            [name]: value
        }));

        setError("");
        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        const studentId = Number(student.studentId);
        const marks = Number(student.marks);

        if (
            !Number.isInteger(studentId) ||
            studentId <= 0 ||
            studentId > 2147483647
        ) {
            setError("Enter a valid positive student ID");
            return;
        }

        if (!student.studentName.trim()) {
            setError("Student name is required");
            return;
        }

        if (!student.department) {
            setError("Select a department");
            return;
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                student.email.trim()
            )
        ) {
            setError("Enter a valid email address");
            return;
        }

        if (
            String(student.marks).trim() === "" ||
            !Number.isFinite(marks) ||
            marks < 0 ||
            marks > 100
        ) {
            setError("Marks must be between 0 and 100");
            return;
        }

        const payload = {
            studentId: studentId,
            studentName: student.studentName.trim(),
            department: student.department,
            email: student.email.trim(),
            marks: marks
        };

        setSaving(true);

        try {
            if (isEdit) {
                await updateStudent(id, payload);
                setSuccess("Student updated successfully");
            } else {
                await addStudent(payload);
                setSuccess("Student registered successfully");
                setStudent(initialStudent);
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading || loadError) {
        return (
            <section className="api-student-form">
                <ApiStatus
                    loading={loading}
                    error={loadError}
                />

                <button
                    className="form-back"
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
        <section className="api-student-form">
            <h2>
                {isEdit
                    ? "Update Student"
                    : "Register Student"}
            </h2>

            {success && (
                <p className="form-success-message">
                    {success}
                </p>
            )}

            {error && (
                <p className="form-error-message" role="alert">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <fieldset disabled={saving}>
                    <label htmlFor="api-student-id">
                        Student ID
                    </label>

                    <input
                        id="api-student-id"
                        type="number"
                        name="studentId"
                        value={student.studentId}
                        onChange={handleChange}
                        readOnly={isEdit}
                    />

                    <label htmlFor="api-student-name">
                        Student Name
                    </label>

                    <input
                        id="api-student-name"
                        type="text"
                        name="studentName"
                        value={student.studentName}
                        onChange={handleChange}
                    />

                    <label htmlFor="api-department">
                        Department
                    </label>

                    <select
                        id="api-department"
                        name="department"
                        value={student.department}
                        onChange={handleChange}
                    >
                        <option value="">
                            Select Department
                        </option>

                        <option value="CSE">CSE</option>
                        <option value="ECE">ECE</option>
                        <option value="IT">IT</option>
                        <option value="EEE">EEE</option>
                        <option value="MECH">MECH</option>
                        <option value="CIVIL">CIVIL</option>
                    </select>

                    <label htmlFor="api-email">
                        Email
                    </label>

                    <input
                        id="api-email"
                        type="email"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                    />

                    <label htmlFor="api-marks">
                        Marks
                    </label>

                    <input
                        id="api-marks"
                        type="number"
                        name="marks"
                        min="0"
                        max="100"
                        step="any"
                        value={student.marks}
                        onChange={handleChange}
                    />

                    <div className="api-form-buttons">
                        <button type="submit">
                            {saving
                                ? "Saving..."
                                : isEdit
                                    ? "Update Student"
                                    : "Register Student"}
                        </button>

                        <button
                            type="button"
                            className="form-back"
                            onClick={() =>
                                navigate("/students/list")
                            }
                        >
                            Back to Student List
                        </button>
                    </div>
                </fieldset>
            </form>
        </section>
    );
}

export default StudentForm;