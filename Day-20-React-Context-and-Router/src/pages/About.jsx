import "./About.css";

function About() {
    return (
        <section className="about-page">
            <h1>About Our Application</h1>

            <p>
                Student Management System is a
                full stack application developed
                as part of Wipro TalentNext
                Full Stack Development.
            </p>

            <h2>Application Features</h2>

            <ul>
                <li>Student Registration</li>
                <li>Student Records and Search</li>
                <li>Course Management</li>
                <li>Marks Calculation</li>
                <li>Form Validation</li>
                <li>Context API</li>
                <li>React Router</li>
                <li>Protected Routes</li>
            </ul>

            <h2>Technologies</h2>

            <ul>
                <li>React JS</li>
                <li>JavaScript and CSS</li>
                <li>Spring Boot</li>
                <li>Microservices</li>
                <li>MySQL</li>
                <li>Apache Kafka</li>
            </ul>

            <h2>Developer</h2>

            <p>Shaik Abdul Kalam Azaad</p>

            <p>
                Wipro TalentNext -
                Full Stack Development
            </p>
        </section>
    );
}

export default About;