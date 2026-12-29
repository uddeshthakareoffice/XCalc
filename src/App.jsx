
import React, { useState } from "react";
import "./App.css";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "C", "0", "=", "+"
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "=") {
      if (!expression.trim()) {
        setResult("Error");
        return;
      }

      try {
        // Evaluate expression following BODMAS rules
        const answer = Function(
          '"use strict"; return (' + expression + ')'
        )();

        setResult(String(answer));
      } catch (error) {
        setResult("Error");
      }

      return;
    }

    setExpression((prev) => prev + value);
    setResult("");
  };

  return (
    <div className="calculator">
      <input
        type="text"
        value={expression}
        readOnly
        placeholder="0"
      />

      <div className="buttons">
        {buttons.map((button, index) => (
          <button
            key={index}
            onClick={() => handleClick(button)}
          >
            {button}
          </button>
        ))}
      </div>

      <div className="result">
        {result}
      </div>
    </div>
  );
}

export default App;
