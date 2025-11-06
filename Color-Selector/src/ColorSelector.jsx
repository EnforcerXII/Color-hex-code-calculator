import { useState } from 'react';

function ColorSelector() {

    const [color, setColor] = useState("#000000");

    const handleColorChange = (event) => {
        setColor(event.target.value);
    }

    return (
        <>
            <input className='colorSelector' type="color" onChange={handleColorChange} />
            <div className="colorDisplay">
                <p>Color: {color}</p>
            </div>
        </>
    );
}

export default ColorSelector;
