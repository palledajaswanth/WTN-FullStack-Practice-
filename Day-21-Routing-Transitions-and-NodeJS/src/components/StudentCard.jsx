import { Link } from "react-router-dom";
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
            <h3>{studentName}</h3>

            <StudentDetails
                studentId={studentId}
                department={department}
                marks={marks}
            />

            <Link
                className="student-details-link"
                to={`/students/${studentId}`}
            >
                View Details
            </Link>
        </div>
    );
}

export default StudentCard;