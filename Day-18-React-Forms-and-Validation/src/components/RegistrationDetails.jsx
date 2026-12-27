import "./RegistrationDetails.css";

function RegistrationDetails({ student }) {
    if (!student) {
        return null;
    }

    return (
        <div className="registration-details">
            <h3>Student Details Submitted Successfully</h3>

            <p>
                <strong>Student Name:</strong>
                {" "}{student.studentName}
            </p>

            <p>
                <strong>Roll Number:</strong>
                {" "}{student.rollNumber}
            </p>

            <p>
                <strong>Email:</strong>
                {" "}{student.email}
            </p>

            <p>
                <strong>Department:</strong>
                {" "}{student.department}
            </p>

            <p>
                <strong>Gender:</strong>
                {" "}{student.gender}
            </p>
        </div>
    );
}

export default RegistrationDetails;