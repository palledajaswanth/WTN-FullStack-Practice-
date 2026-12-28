import { useState, useEffect } from "react";

function EffectLifecycle() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Hook: Component Mounted");

        return () => {
            console.log("Hook: Component Cleanup");
        };
    }, []);

    useEffect(() => {
        console.log(
            "Hook: Count Effect Executed",
            count
        );
    }, [count]);

    return (
        <div className="lifecycle-card">
            <h3>Functional Component Lifecycle</h3>

            <p>Count: {count}</p>

            <button
                onClick={() => setCount(c => c + 1)}
            >
                Update Component
            </button>
        </div>
    );
}

export default EffectLifecycle;