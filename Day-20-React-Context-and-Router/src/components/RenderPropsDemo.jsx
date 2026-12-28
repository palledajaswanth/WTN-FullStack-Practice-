import CounterProvider from "./CounterProvider";
import "./RenderPropsDemo.css";

function RenderPropsDemo() {
    return (
        <section className="render-container">
            <h2>Render Props Demonstration</h2>

            <CounterProvider
                render={({
                    count,
                    increase,
                    decrease,
                    reset
                }) => (
                    <div className="render-card">
                        <h3>Counter Application</h3>

                        <h1>{count}</h1>

                        <div className="render-buttons">
                            <button onClick={decrease}>
                                Decrease
                            </button>

                            <button onClick={reset}>
                                Reset
                            </button>

                            <button onClick={increase}>
                                Increase
                            </button>
                        </div>
                    </div>
                )}
            />

            <CounterProvider
                render={({ count, increase, reset }) => (
                    <div className="render-card">
                        <h3>Even or Odd Checker</h3>

                        <h1>{count}</h1>

                        <p className="number-result">
                            {count % 2 === 0
                                ? "Even Number"
                                : "Odd Number"}
                        </p>

                        <div className="render-buttons">
                            <button onClick={increase}>
                                Next Number
                            </button>

                            <button onClick={reset}>
                                Reset
                            </button>
                        </div>
                    </div>
                )}
            />

            <p className="render-note">
                Both demonstrations reuse the same
                CounterProvider component.
            </p>
        </section>
    );
}

export default RenderPropsDemo;