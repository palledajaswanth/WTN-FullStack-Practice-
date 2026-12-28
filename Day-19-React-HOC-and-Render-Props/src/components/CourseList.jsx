import "./CourseList.css";

function CourseList() {
    const courses = [
        {
            courseId: 201,
            courseName: "Java Programming",
            department: "CSE",
            credits: 4
        },
        {
            courseId: 202,
            courseName: "Database Management Systems",
            department: "CSE",
            credits: 3
        },
        {
            courseId: 203,
            courseName: "React JS",
            department: "CSE",
            credits: 3
        },
        {
            courseId: 204,
            courseName: "Computer Networks",
            department: "IT",
            credits: 4
        },
        {
            courseId: 205,
            courseName: "Digital Electronics",
            department: "ECE",
            credits: 3
        }
    ];

    return (
        <section className="course-list">
            <h2>Course Records</h2>

            <div className="course-grid">
                {courses.map(course => (
                    <div
                        className="course-card"
                        key={course.courseId}
                    >
                        <h3>{course.courseName}</h3>

                        <p>
                            <strong>Course ID:</strong>
                            {" "}{course.courseId}
                        </p>

                        <p>
                            <strong>Department:</strong>
                            {" "}{course.department}
                        </p>

                        <p>
                            <strong>Credits:</strong>
                            {" "}{course.credits}
                        </p>
                    </div>
                ))}
            </div>

            <p className="course-count">
                Total Courses: {courses.length}
            </p>
        </section>
    );
}

export default CourseList;