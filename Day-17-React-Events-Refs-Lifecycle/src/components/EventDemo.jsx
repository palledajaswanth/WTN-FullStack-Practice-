import { useState } from "react";
import "./EventDemo.css";

function EventDemo() {
    const [name, setName] = useState("");
    const [submittedName, setSubmittedName] = useState("");

    function handleChange(event) {
        setName(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "") {
            alert("Enter student name");
            return;
        }

        setSubmittedName(name.trim());
        console.log("Student submitted:", name.trim());
    }

    function handleClear() {
        setName("");
        setSubmittedName("");
        console.log("Clear button clicked");
    }

    return (
        <section className="event-container">
            <h2>React Events</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="event-name">
                    Student Name
                </label>

                <input
                    id="event-name"
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={handleChange}
                />

                <p>Live Input: {name}</p>

                <div className="event-buttons">
                    <button type="submit">
                        Submit
                    </button>

                    <button
                        type="button"
                        onClick={handleClear}
                    >
                        Clear
                    </button>
                </div>
            </form>

            {submittedName && (
                <div className="event-result">
                    Submitted Student: {submittedName}
                </div>
            )}
        </section>
    );
}

export default EventDemo;