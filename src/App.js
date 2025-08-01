// import logo from './logo.svg';
import './App.css';
import { useState } from "react";
import Inputt from "./input";
import Square from "./square";

function App() {
  const [colorValue, setColorValue] = useState("")
  const [hexValue, setHexValue] = useState("")
  const [isDark, setIsDark] = useState(true)

  return (
    <div className="App">

      <Square
        colorValue={colorValue}
        hexValue={hexValue}
        isDark={isDark}
      />

      <Inputt
        colorValue={colorValue}
        setColorValue={setColorValue}
        setHexValue={setHexValue}
        isDark={isDark}
        setIsDark={setIsDark}
      />

    </div>
  );
}

export default App;
