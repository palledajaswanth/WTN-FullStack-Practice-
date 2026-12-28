import { Component } from "react";

class ClassLifecycle extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0
        };
    }

    componentDidMount() {
        console.log("Class: Component Mounted");
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.count !== this.state.count) {
            console.log(
                "Class: Component Updated",
                this.state.count
            );
        }
    }

    componentWillUnmount() {
        console.log("Class: Component Unmounted");
    }

    render() {
        return (
            <div className="lifecycle-card">
                <h3>Class Component Lifecycle</h3>

                <p>Count: {this.state.count}</p>

                <button
                    onClick={() =>
                        this.setState(prev => ({
                            count: prev.count + 1
                        }))
                    }
                >
                    Update Component
                </button>
            </div>
        );
    }
}

export default ClassLifecycle;