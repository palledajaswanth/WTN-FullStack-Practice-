import StudentCard from "./StudentCard";
import "./StudentList.css";

function StudentList() {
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

    return (
        <section className="student-list">
            <h2 className="list-title">Student Records</h2>

            <div className="student-grid">
                {students.map((student) => (
                    <StudentCard
                        key={student.studentId}
                        student={student}
                    />
                ))}
            </div>

            <p className="student-count">
                Total Students: {students.length}
            </p>
        </section>
    );
}

export default StudentList;