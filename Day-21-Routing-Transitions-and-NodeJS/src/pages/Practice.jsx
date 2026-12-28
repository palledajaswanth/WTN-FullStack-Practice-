import Welcome from "../components/Welcome";
import StudentRegistrationForm from "../components/StudentRegistrationForm";
import Counter from "../components/Counter";
import MarksCalculator from "../components/MarksCalculator";
import EventDemo from "../components/EventDemo";
import RefDemo from "../components/RefDemo";
import LifecycleDemo from "../components/LifecycleDemo";
import HOCDemo from "../components/HOCDemo";
import RenderPropsDemo from "../components/RenderPropsDemo";
import "./Practice.css";

function Practice() {
    return (
        <section className="practice-page">
            <h1>React Hands-on Exercises</h1>

            <Welcome />

            <StudentRegistrationForm />

            <HOCDemo />

            <RenderPropsDemo />

            <Counter />

            <MarksCalculator />

            <EventDemo />

            <RefDemo />

            <LifecycleDemo />
        </section>
    );
}

export default Practice;