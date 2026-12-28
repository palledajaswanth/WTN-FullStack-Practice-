import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
    getStudents,
    deleteStudent
} from "../services/studentService";

import ApiStatus from "../components/ApiStatus";

function StudentRecords() {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [refresh, setRefresh] = useState(0);
    const [deleting, setDeleting] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getStudents(controller.signal)
            .then(data => {
                setStudents(data);
                setError("");
            })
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
    }, [refresh]);

    function reloadStudents() {
        setLoading(true);
        setError("");
        setRefresh(previous => previous + 1);
    }

    async function handleDelete(id) {
        if (!window.confirm(`Delete student ${id}?`)) {
            return;
        }

        setDeleting(id);
        setError("");
        setMessage("");

        try {
            await deleteStudent(id);

            setStudents(previous =>
                previous.filter(
                    student => student.studentId !== id
                )
            );

            setMessage("Student deleted successfully");
        } catch (error) {
            setError(error.message);
        } finally {
            setDeleting(null);
        }
    }

    const query = search.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        [
            student.studentId,
            student.studentName,
            student.department,
            student.email
        ].some(value =>
            String(value ?? "")
                .toLowerCase()
                .includes(query)
        )
    );

    return (
        <section className="records-page">
            <h2>Student Records</h2>

            <div className="records-toolbar">
                <input
                    type="text"
                    placeholder="Search by ID, name, email or department"
                    value={search}
                    onChange={event =>
                        setSearch(event.target.value)
                    }
                />

                <Link to="/students/register">
                    Add Student
                </Link>

                <button
                    onClick={reloadStudents}
                    disabled={loading || deleting !== null}
                >
                    Refresh
                </button>
            </div>

            {message && (
                <p className="records-success">
                    {message}
                </p>
            )}

            <ApiStatus
                loading={loading}
                error={error}
                onRetry={reloadStudents}
            />

            {!loading && (
                <>
                    <div className="records-table-wrapper">
                        <table className="records-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                    <th>Email</th>
                                    <th>Marks</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredStudents.map(student => (
                                    <tr key={student.studentId}>
                                        <td>{student.studentId}</td>
                                        <td>{student.studentName}</td>
                                        <td>{student.department}</td>
                                        <td>{student.email}</td>
                                        <td>{student.marks}</td>

                                        <td>
                                            <div className="record-actions">
                                                <Link
                                                    className="record-view"
                                                    to={`/students/${student.studentId}`}
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    className="record-edit"
                                                    to={`/students/edit/${student.studentId}`}
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    className="record-delete"
                                                    disabled={deleting !== null}
                                                    onClick={() =>
                                                        handleDelete(student.studentId)
                                                    }
                                                >
                                                    {deleting === student.studentId
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {!error && filteredStudents.length === 0 && (
                        <p className="records-empty">
                            No students found
                        </p>
                    )}

                    <p className="records-count">
                        Showing {filteredStudents.length} of{" "}
                        {students.length} students
                    </p>
                </>
            )}
        </section>
    );
}

export default StudentRecords;