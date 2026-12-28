import CourseList from "../components/CourseList";
import "./Courses.css";

function Courses() {
    return (
        <section className="courses-page">
            <h1>Course Management</h1>

            <p className="courses-description">
                Explore available courses,
                departments and credits.
            </p>

            <CourseList />
        </section>
    );
}

export default Courses;