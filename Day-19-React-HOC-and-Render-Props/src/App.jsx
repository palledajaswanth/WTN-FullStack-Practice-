import Header from "./components/Header";
import Counter from "./components/Counter";
import MarksCalculator from "./components/MarksCalculator";
import EventDemo from "./components/EventDemo";
import RefDemo from "./components/RefDemo";
import LifecycleDemo from "./components/LifecycleDemo";
import StudentRegistrationForm from "./components/StudentRegistrationForm";
import HOCDemo from "./components/HOCDemo";
import RenderPropsDemo from "./components/RenderPropsDemo";
import Footer from "./components/Footer";
import "./App.css";

function App() {
    return (
        <div className="app">
            <Header />

            <main className="main-content">
                <StudentRegistrationForm />
                <HOCDemo />
                <RenderPropsDemo />
                <Counter />
                <MarksCalculator />
                <EventDemo />
                <RefDemo />
                <LifecycleDemo />
            </main>

            <Footer />
        </div>
    );
}

export default App;