import { Routes, Route, useParams } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Student from "./pages/Student";
import StudentOverview from "./pages/StudentOverview";
import StudentRecords from "./pages/StudentRecords";
import StudentForm from "./pages/StudentForm";
import StudentProfile from "./pages/StudentProfile";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Login from "./pages/Login";
import Practice from "./pages/Practice";
import NotFound from "./pages/NotFound";

import "./App.css";
import "./pages/StudentRecords.css";

function StudentProfileRoute() {
    const { id } = useParams();

    return <StudentProfile key={id} />;
}

function StudentEditRoute() {
    const { id } = useParams();

    return <StudentForm key={id} />;
}

function App() {
    return (
        <div className="app">
            <Header />

            <Navbar />

            <main className="main-content">
                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/students"
                        element={
                            <ProtectedRoute>
                                <Student />
                            </ProtectedRoute>
                        }
                    >
                        <Route
                            index
                            element={<StudentOverview />}
                        />

                        <Route
                            path="list"
                            element={<StudentRecords />}
                        />

                        <Route
                            path="register"
                            element={<StudentForm key="register" />}
                        />

                        <Route
                            path="edit/:id"
                            element={<StudentEditRoute />}
                        />

                        <Route
                            path=":id"
                            element={<StudentProfileRoute />}
                        />
                    </Route>

                    <Route
                        path="/courses"
                        element={<Courses />}
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/practice"
                        element={<Practice />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default App;