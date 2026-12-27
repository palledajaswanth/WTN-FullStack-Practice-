import { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <section className="counter-container">
            <h2>Counter Application</h2>

            <h1 className="counter-value">{count}</h1>

            <div className="counter-buttons">
                <button
                    className="decrease-btn"
                    onClick={() => setCount(c => c - 1)}
                >
                    Decrease
                </button>

                <button
                    className="reset-btn"
                    onClick={() => setCount(0)}
                >
                    Reset
                </button>

                <button
                    className="increase-btn"
                    onClick={() => setCount(c => c + 1)}
                >
                    Increase
                </button>
            </div>
        </section>
    );
}

export default Counter;