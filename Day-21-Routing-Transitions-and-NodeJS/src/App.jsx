import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import StudentList from "./components/StudentList";
import StudentRegistrationForm from "./components/StudentRegistrationForm";

import Home from "./pages/Home";
import Student from "./pages/Student";
import StudentOverview from "./pages/StudentOverview";
import StudentProfile from "./pages/StudentProfile";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Login from "./pages/Login";
import Practice from "./pages/Practice";
import NotFound from "./pages/NotFound";

import "./App.css";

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
                            element={<StudentList />}
                        />

                        <Route
                            path="register"
                            element={
                                <StudentRegistrationForm />
                            }
                        />

                        <Route
                            path=":id"
                            element={<StudentProfile />}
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