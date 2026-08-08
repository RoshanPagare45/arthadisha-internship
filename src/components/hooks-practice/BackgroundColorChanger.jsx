import { useState } from 'react';

export default function BackgroundColorChanger() {
    const [color, setColor] = useState('white');

    const colors = ['red', 'blue', 'green', 'yellow', 'purple'];

    return (
        <div
            style={{
                backgroundColor: color,
                padding: '30px',
                marginBottom: '40px',
                borderRadius: '10px'
            }}
        >
            <h2>Background Color Changer</h2>

            <p>Current Color: {color}</p>

            <div
                style={{
                    display: 'flex',
                    gap: '10px',
                    justifyContent: 'center'
                }}
            >
                {colors.map((colorName) => (
                    <button
                        key={colorName}
                        onClick={() => setColor(colorName)}
                    >
                        {colorName}
                    </button>
                ))}
            </div>
        </div>
    );
}