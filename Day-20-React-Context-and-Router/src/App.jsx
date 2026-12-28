import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Student from "./pages/Student";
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
                    />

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