import { useState } from "react";
import ControlledForm from "./ControlledForm";
import UncontrolledForm from "./UncontrolledForm";
import "./StudentRegistrationForm.css";

function StudentRegistrationForm() {
    const [mode, setMode] = useState("controlled");

    return (
        <section className="registration-container">
            <h2>Student Registration Form</h2>

            <div className="registration-tabs">
                <button
                    className={
                        mode === "controlled" ? "active" : ""
                    }
                    onClick={() => setMode("controlled")}
                >
                    Controlled Form
                </button>

                <button
                    className={
                        mode === "uncontrolled" ? "active" : ""
                    }
                    onClick={() => setMode("uncontrolled")}
                >
                    Uncontrolled Form
                </button>
            </div>

            {mode === "controlled"
                ? <ControlledForm />
                : <UncontrolledForm />
            }
        </section>
    );
}

export default StudentRegistrationForm;