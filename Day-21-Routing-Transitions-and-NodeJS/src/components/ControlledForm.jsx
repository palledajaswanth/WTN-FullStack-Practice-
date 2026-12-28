import { useState } from "react";
import FormInput from "./FormInput";
import RegistrationDetails from "./RegistrationDetails";
import validateStudent from "./validateStudent";

const initialStudent = {
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    gender: ""
};

function ControlledForm() {
    const [student, setStudent] = useState(initialStudent);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(null);

    function handleChange(event) {
        const { name, value } = event.target;

        setStudent(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateStudent(student);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted({ ...student });
            console.log("Controlled Form:", student);
        } else {
            setSubmitted(null);
        }
    }

    function handleReset() {
        setStudent(initialStudent);
        setErrors({});
        setSubmitted(null);
    }

    return (
        <>
            <h3 className="registration-subtitle">
                Controlled Registration Form
            </h3>

            <form onSubmit={handleSubmit} noValidate>
                <FormInput
                    label="Student Name"
                    name="studentName"
                    type="text"
                    placeholder="Enter student name"
                    value={student.studentName}
                    onChange={handleChange}
                    error={errors.studentName}
                />

                <FormInput
                    label="Roll Number"
                    name="rollNumber"
                    type="text"
                    placeholder="Enter roll number"
                    value={student.rollNumber}
                    onChange={handleChange}
                    error={errors.rollNumber}
                />

                <FormInput
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    value={student.email}
                    onChange={handleChange}
                    error={errors.email}
                />

                <div className="registration-field">
                    <label htmlFor="controlled-department">
                        Department
                    </label>

                    <select
                        id="controlled-department"
                        name="department"
                        value={student.department}
                        onChange={handleChange}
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
                                    checked={student.gender === gender}
                                    onChange={handleChange}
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

export default ControlledForm;