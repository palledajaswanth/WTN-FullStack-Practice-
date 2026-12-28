import { useState } from "react";
import StudentList from "./StudentList";
import CourseList from "./CourseList";
import withLogger from "./withLogger";
import "./HOCDemo.css";

const LoggedStudentList = withLogger(StudentList);
const LoggedCourseList = withLogger(CourseList);

function HOCDemo() {
    const [showStudents, setShowStudents] = useState(true);
    const [showCourses, setShowCourses] = useState(true);

    return (
        <section className="hoc-container">
            <h2>Higher Order Component Demo</h2>

            <div className="hoc-buttons">
                <button
                    onClick={() =>
                        setShowStudents(prev => !prev)
                    }
                >
                    {showStudents ? "Hide" : "Show"}
                    {" "}Students
                </button>

                <button
                    onClick={() =>
                        setShowCourses(prev => !prev)
                    }
                >
                    {showCourses ? "Hide" : "Show"}
                    {" "}Courses
                </button>
            </div>

            {showStudents && <LoggedStudentList />}

            {showCourses && <LoggedCourseList />}

            <p className="hoc-note">
                Open the browser console to observe
                HOC logging messages.
            </p>
        </section>
    );
}

export default HOCDemo;