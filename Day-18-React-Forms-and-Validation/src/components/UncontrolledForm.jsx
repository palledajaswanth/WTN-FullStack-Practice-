import { useRef, useState } from "react";
import FormInput from "./FormInput";
import RegistrationDetails from "./RegistrationDetails";
import validateStudent from "./validateStudent";

function UncontrolledForm() {
    const formRef = useRef(null);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(formRef.current);

        const student = {
            studentName: formData.get("studentName") || "",
            rollNumber: formData.get("rollNumber") || "",
            email: formData.get("email") || "",
            department: formData.get("department") || "",
            gender: formData.get("gender") || ""
        };

        const validationErrors = validateStudent(student);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(student);
            console.log("Uncontrolled Form:", student);
        } else {
            setSubmitted(null);
        }
    }

    function handleReset() {
        formRef.current.reset();
        setErrors({});
        setSubmitted(null);
    }

    return (
        <>
            <h3 className="registration-subtitle">
                Uncontrolled Registration Form
            </h3>

            <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
            >
                <FormInput
                    label="Student Name"
                    name="studentName"
                    type="text"
                    placeholder="Enter student name"
                    defaultValue=""
                    error={errors.studentName}
                />

                <FormInput
                    label="Roll Number"
                    name="rollNumber"
                    type="text"
                    placeholder="Enter roll number"
                    defaultValue=""
                    error={errors.rollNumber}
                />

                <FormInput
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    defaultValue=""
                    error={errors.email}
                />

                <div className="registration-field">
                    <label htmlFor="uncontrolled-department">
                        Department
                    </label>

                    <select
                        id="uncontrolled-department"
                        name="department"
                        defaultValue=""
                    >
                        <option value="">
                            Select Department
                        </option>
                        <option value="CSE">CSE</option>
                        <option value="ECE">ECE</option>
                        <option value="IT">IT</option>
                        <option value="EEE">EEE</option>
                        <option value="MECH">MECH</option>
                        <option value="CIVIL">CIVIL</option>
                    </select>

                    {errors.department && (
                        <span className="form-error">
                            {errors.department}
                        </span>
                    )}
                </div>

                <fieldset className="gender-field">
                    <legend>Gender</legend>

                    <div className="gender-options">
                        {["Male", "Female", "Other"].map(gender => (
                            <label key={gender}>
                                <input
                                    type="radio"
                                    name="gender"
                                    value={gender}
                                />
                                {gender}
                            </label>
                        ))}
                    </div>

                    {errors.gender && (
                        <span className="form-error">
                            {errors.gender}
                        </span>
                    )}
                </fieldset>

                <div className="registration-buttons">
                    <button type="submit">
                        Register Student
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </div>
            </form>

            <RegistrationDetails student={submitted} />
        </>
    );
}

export default UncontrolledForm;