import "./StudentDetails.css";

function StudentDetails({
    studentId,
    department,
    marks
}) {
    return (
        <div className="student-details">
            <p>
                <strong>Student ID:</strong> {studentId}
            </p>

            <p>
                <strong>Department:</strong> {department}
            </p>

            <p>
                <strong>Marks:</strong> {marks}
            </p>
        </div>
    );
}

export default StudentDetails;