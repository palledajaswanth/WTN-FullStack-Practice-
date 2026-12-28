import { useState } from "react";
import ClassLifecycle from "./ClassLifecycle";
import EffectLifecycle from "./EffectLifecycle";
import "./LifecycleDemo.css";

function LifecycleDemo() {
    const [showClass, setShowClass] = useState(true);
    const [showEffect, setShowEffect] = useState(true);

    return (
        <section className="lifecycle-container">
            <h2>React Lifecycle Demonstration</h2>

            <div className="lifecycle-buttons">
                <button
                    onClick={() =>
                        setShowClass(value => !value)
                    }
                >
                    {showClass ? "Unmount" : "Mount"}
                    {" "}Class Component
                </button>

                <button
                    onClick={() =>
                        setShowEffect(value => !value)
                    }
                >
                    {showEffect ? "Unmount" : "Mount"}
                    {" "}Functional Component
                </button>
            </div>

            {showClass && <ClassLifecycle />}

            {showEffect && <EffectLifecycle />}

            <p className="lifecycle-note">
                Open the browser console to observe
                lifecycle messages.
            </p>
        </section>
    );
}

export default LifecycleDemo;