import "./Welcome.css";

function Welcome() {
    return (
        <div className="welcome-card">
            <h1>Welcome to Student Management System</h1>
            <p className="subtitle">
                Wipro TalentNext Full Stack Development
            </p>

            <div className="student-info">
                <h2>Student Information</h2>
                <p><strong>Student ID:</strong> 101</p>
                <p><strong>Student Name:</strong> Rahul</p>
                <p><strong>Department:</strong> CSE</p>
                <p><strong>Email:</strong> rahul@example.com</p>
                <p><strong>Marks:</strong> 95</p>
            </div>

            <p className="status">
                Student Registration Successful
            </p>
        </div>
    );
}

export default Welcome;