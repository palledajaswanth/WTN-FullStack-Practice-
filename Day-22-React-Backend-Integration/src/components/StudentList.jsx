import { useState } from "react";
import StudentCard from "./StudentCard";
import students from "../data/students";
import "./StudentList.css";

function StudentList() {
    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.studentName.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query) ||
        String(student.studentId).includes(query)
    );

    return (
        <section className="student-list">
            <h2>Student Records</h2>

            <input
                className="search-input"
                type="text"
                placeholder="Search by ID, name or department..."
                value={search}
                onChange={event =>
                    setSearch(event.target.value)
                }
            />

            <div className="student-grid">
                {filteredStudents.map(student => (
                    <StudentCard
                        key={student.studentId}
                        studentId={student.studentId}
                        studentName={student.studentName}
                        department={student.department}
                        marks={student.marks}
                    />
                ))}
            </div>

            {filteredStudents.length === 0 && (
                <p className="no-students">
                    No students found
                </p>
            )}

            <p className="student-count">
                Total Students: {filteredStudents.length}
            </p>
        </section>
    );
}

export default StudentList;