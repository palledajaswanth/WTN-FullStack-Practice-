import "./StudentDetails.css";

function StudentDetails({ student }) {
    return (
        <div className="student-details">
            <p>
                <strong>Student ID:</strong> {student.studentId}
            </p>
            <p>
                <strong>Department:</strong> {student.department}
            </p>
            <p>
                <strong>Marks:</strong> {student.marks}
            </p>
        </div>
    );
}

export default StudentDetails;