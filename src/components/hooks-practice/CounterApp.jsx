import { useState } from 'react';

export default function CounterApp() {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(count + 1);
    }

    function decrease() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    function reset() {
        setCount(0);
    }

    return (
        <div style={{ marginBottom: '40px' }}>
            <h2>Counter App</h2>

            <h3>Count: {count}</h3>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={increase}>+1</button>

                <button onClick={decrease} disabled={count === 0}>
                    -1
                </button>

                <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
}