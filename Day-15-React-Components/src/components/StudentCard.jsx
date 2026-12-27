import StudentDetails from "./StudentDetails";
import "./StudentCard.css";

function StudentCard({ student }) {
    return (
        <div className="student-card">
            <h2>{student.studentName}</h2>
            <StudentDetails student={student} />
        </div>
    );
}

export default StudentCard;