import { useState } from 'react';

export default function ToggleVisibility() {
    const [isVisible, setIsVisible] = useState(true);

    function toggleVisibility() {
        setIsVisible(!isVisible);
    }

    return (
        <div style={{ marginBottom: '40px' }}>
            <h2>Toggle Visibility</h2>

            {isVisible && (
                <p>
                    React Hooks make it easy to manage state inside functional components.
                </p>
            )}

            <button onClick={toggleVisibility}>
                {isVisible ? 'Hide' : 'Show'}
            </button>
        </div>
    );
}