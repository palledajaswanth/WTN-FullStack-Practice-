import { useState } from "react";
import "./MarksCalculator.css";

function MarksCalculator() {
    const [subject1, setSubject1] = useState("");
    const [subject2, setSubject2] = useState("");
    const [subject3, setSubject3] = useState("");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    function calculateMarks(event) {
        event.preventDefault();

        const m1 = Number(subject1);
        const m2 = Number(subject2);
        const m3 = Number(subject3);

        if (
            subject1 === "" ||
            subject2 === "" ||
            subject3 === "" ||
            !Number.isFinite(m1) ||
            !Number.isFinite(m2) ||
            !Number.isFinite(m3) ||
            m1 < 0 || m1 > 100 ||
            m2 < 0 || m2 > 100 ||
            m3 < 0 || m3 > 100
        ) {
            setError("Enter valid marks between 0 and 100");
            setResult(null);
            return;
        }

        const total = m1 + m2 + m3;
        const average = total / 3;

        const status =
            m1 >= 40 && m2 >= 40 && m3 >= 40
                ? "PASS"
                : "FAIL";

        setResult({
            total: total,
            average: average,
            status: status
        });

        setError("");
    }

    function resetMarks() {
        setSubject1("");
        setSubject2("");
        setSubject3("");
        setResult(null);
        setError("");
    }

    return (
        <section className="marks-container">
            <h2>Marks Calculator</h2>

            <form onSubmit={calculateMarks} noValidate>
                <label>Subject 1</label>
                <input
                    type="number"
                    placeholder="Enter subject 1 marks"
                    value={subject1}
                    onChange={(e) => {
                        setSubject1(e.target.value);
                        setResult(null);
                    }}
                />

                <label>Subject 2</label>
                <input
                    type="number"
                    placeholder="Enter subject 2 marks"
                    value={subject2}
                    onChange={(e) => {
                        setSubject2(e.target.value);
                        setResult(null);
                    }}
                />

                <label>Subject 3</label>
                <input
                    type="number"
                    placeholder="Enter subject 3 marks"
                    value={subject3}
                    onChange={(e) => {
                        setSubject3(e.target.value);
                        setResult(null);
                    }}
                />

                <div className="marks-buttons">
                    <button type="submit">
                        Calculate Result
                    </button>

                    <button
                        type="button"
                        onClick={resetMarks}
                    >
                        Reset
                    </button>
                </div>
            </form>

            {error && (
                <p className="marks-error">{error}</p>
            )}

            {result && (
                <div className="marks-result">
                    <p>
                        <strong>Total Marks:</strong>
                        {" "}{result.total} / 300
                    </p>

                    <p>
                        <strong>Average:</strong>
                        {" "}{result.average.toFixed(2)}%
                    </p>

                    <p>
                        <strong>Result:</strong>{" "}
                        <span className={
                            result.status === "PASS"
                                ? "pass"
                                : "fail"
                        }>
                            {result.status}
                        </span>
                    </p>
                </div>
            )}
        </section>
    );
}

export default MarksCalculator;