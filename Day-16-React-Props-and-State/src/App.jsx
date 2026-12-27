import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Counter from "./components/Counter";
import MarksCalculator from "./components/MarksCalculator";
import Footer from "./components/Footer";
import "./App.css";

function App() {
    return (
        <div className="app">
            <Header />

            <main className="main-content">
                <StudentList />
                <Counter />
                <MarksCalculator />
            </main>

            <Footer />
        </div>
    );
}

export default App;