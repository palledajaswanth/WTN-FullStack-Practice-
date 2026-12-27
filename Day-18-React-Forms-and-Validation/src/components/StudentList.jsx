import { useState } from "react";
import StudentCard from "./StudentCard";
import "./StudentList.css";

function StudentList() {
    const [search, setSearch] = useState("");

    const students = [
        {
            studentId: 101,
            studentName: "Rahul",
            department: "CSE",
            marks: 95
        },
        {
            studentId: 102,
            studentName: "Priya",
            department: "ECE",
            marks: 89
        },
        {
            studentId: 103,
            studentName: "Arjun",
            department: "CSE",
            marks: 92
        },
        {
            studentId: 104,
            studentName: "Sneha",
            department: "IT",
            marks: 87
        },
        {
            studentId: 105,
            studentName: "Karthik",
            department: "CSE",
            marks: 96
        }
    ];

    const searchText = search.trim().toLowerCase();

    const filteredStudents = students.filter(
        (student) =>
            student.studentName.toLowerCase()
                .includes(searchText) ||
            student.department.toLowerCase()
                .includes(searchText) ||
            String(student.studentId)
                .includes(searchText)
    );

    return (
        <section className="student-list">
            <h2 className="list-title">
                Student Records
            </h2>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by ID, name or department..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />
            </div>

            <div className="student-grid">
                {filteredStudents.map((student) => (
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