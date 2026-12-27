import StudentDetails from "./StudentDetails";
import "./StudentCard.css";

function StudentCard({
    studentId,
    studentName,
    department,
    marks
}) {
    return (
        <div className="student-card">
            <h2>{studentName}</h2>

            <StudentDetails
                studentId={studentId}
                department={department}
                marks={marks}
            />
        </div>
    );
}

export default StudentCard;