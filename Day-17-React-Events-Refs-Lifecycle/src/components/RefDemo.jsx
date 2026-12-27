import { useRef, useState } from "react";
import "./RefDemo.css";

function RefDemo() {
    const inputRef = useRef(null);
    const elementRef = useRef(null);
    const [value, setValue] = useState("");

    function focusInput() {
        inputRef.current.focus();
    }

    function readInput() {
        setValue(inputRef.current.value);

        console.log(
            "Input value:",
            inputRef.current.value
        );
    }

    function highlightElement() {
        elementRef.current.classList.toggle(
            "ref-highlight"
        );
    }

    function clearInput() {
        inputRef.current.value = "";
        setValue("");
        inputRef.current.focus();
    }

    return (
        <section className="ref-container">
            <h2>React Refs</h2>

            <input
                type="text"
                ref={inputRef}
                placeholder="Enter student name"
                aria-label="Student name"
            />

            <div className="ref-buttons">
                <button onClick={focusInput}>
                    Focus Input
                </button>

                <button onClick={readInput}>
                    Read Value
                </button>

                <button onClick={clearInput}>
                    Clear
                </button>
            </div>

            <p className="ref-value">
                Input Value: {value}
            </p>

            <div
                className="ref-element"
                ref={elementRef}
            >
                This is a DOM element.
            </div>

            <button
                className="highlight-button"
                onClick={highlightElement}
            >
                Highlight Element
            </button>
        </section>
    );
}

export default RefDemo;