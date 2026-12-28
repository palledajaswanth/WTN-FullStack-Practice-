import { useState } from "react";

function CounterProvider({ render }) {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => prev - 1);
    }

    function reset() {
        setCount(0);
    }

    return render({
        count,
        increase,
        decrease,
        reset
    });
}

export default CounterProvider;