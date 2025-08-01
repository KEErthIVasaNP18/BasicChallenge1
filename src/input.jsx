import React from "react";
import colorNames from 'colornames'

function Inputt({ colorValue, setColorValue, setHexValue, isDark, setIsDark }) {

    return (
        <form onSubmit={(e) => e.preventDefault()} > <br />
            <input type="text"
                placeholder="Add Color name"
                style={{ paddingLeft: '30px' }}
                value={colorValue} onChange={(e) => {
                    setColorValue(e.target.value);
                    setHexValue(colorNames(e.target.value))
                }}
            />  <br /><br />
            <button onClick={() => setIsDark(!isDark)}>Toggle Text color</button>
        </form >
    )

}

export default Inputt;